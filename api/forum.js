// The forum's server code. On Vercel, every file in api/ becomes a "serverless
// function": this one answers at /api/forum.
//
//   GET  /api/forum                       -> the newest 100 posts (with replies)
//   POST /api/forum {action: "post",  author, title, body}
//   POST /api/forum {action: "reply", post_id, author, body}
//
// Posts are stored in Upstash Redis (a database Vercel can connect for you).
// Connecting it adds these settings to the project automatically:
//   KV_REST_API_URL and KV_REST_API_TOKEN  (or UPSTASH_REDIS_REST_URL / _TOKEN)
// Without them the forum answers 503 "not_configured" and the page says so.

const DB_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const DB_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const LIMITS = { author: 40, title: 120, body: 5000 };
const COOLDOWN_SECONDS = 30;          // one post or reply per visitor per 30 s (slows spam)

// Send one Redis command, e.g. redis("GET", "post:1"), over Upstash's web API
async function redis(...command) {
  const r = await fetch(DB_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${DB_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
  });
  const out = await r.json();
  if (out.error) throw new Error(out.error);
  return out.result;
}

const clean = (value, max) => String(value ?? "").trim().slice(0, max);

module.exports = async function handler(req, res) {
  if (!DB_URL || !DB_TOKEN) return res.status(503).json({ error: "not_configured" });

  try {
    // ---------- Read posts ----------
    if (req.method === "GET") {
      const ids = await redis("LRANGE", "posts", "0", "99");       // newest first
      if (!ids.length) return res.status(200).json({ posts: [] });
      const raw = await redis("MGET", ...ids.map(id => `post:${id}`));
      return res.status(200).json({ posts: raw.filter(Boolean).map(s => JSON.parse(s)) });
    }

    if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });

    // ---------- Check the input first ----------
    const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const author = clean(b.author, LIMITS.author) || "Anonymous";
    const body = clean(b.body, LIMITS.body);
    if (!body) return res.status(400).json({ error: "Write a message first." });

    let post = null;
    if (b.action === "post") {
      const title = clean(b.title, LIMITS.title);
      if (!title) return res.status(400).json({ error: "A post needs a title." });
      post = { title };
    } else if (b.action === "reply") {
      const raw = await redis("GET", `post:${Number(b.post_id)}`);
      if (!raw) return res.status(404).json({ error: "That post no longer exists." });
      post = JSON.parse(raw);
    } else {
      return res.status(400).json({ error: "Unknown action." });
    }

    // ---------- Slow down spam: one message per visitor every 30 s ----------
    // "SET key value EX 30 NX" only succeeds if the key doesn't exist yet,
    // and the key deletes itself after 30 seconds.
    const visitor = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
    const allowed = await redis("SET", `cooldown:${visitor}`, "1", "EX", String(COOLDOWN_SECONDS), "NX");
    if (!allowed) return res.status(429).json({ error: `Please wait ${COOLDOWN_SECONDS} s between posts.` });

    const now = new Date().toISOString();
    if (b.action === "post") {
      const id = await redis("INCR", "post_id");                    // 1, 2, 3, ...
      post = { id, author, title: post.title, body, created_at: now, replies: [] };
      await redis("SET", `post:${id}`, JSON.stringify(post));
      await redis("LPUSH", "posts", String(id));
    } else {
      post.replies.push({ author, body, created_at: now });
      await redis("SET", `post:${post.id}`, JSON.stringify(post));
    }
    return res.status(200).json({ ok: true, post });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
};
