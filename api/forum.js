// The forum's server code. On Vercel, every file in api/ becomes a "serverless
// function": this one answers at /api/forum.
//
//   GET  /api/forum                       -> the newest 100 posts (with replies)
//   POST /api/forum {action: "post",  author, title, body}
//   POST /api/forum {action: "reply", post_id, author, body}
//   POST /api/forum {action: "delete", password, post_id, reply_index?}   (moderators)
//
// Posts are stored in Upstash Redis (a database Vercel can connect for you).
// Connecting it adds these settings to the project automatically:
//   KV_REST_API_URL and KV_REST_API_TOKEN  (or UPSTASH_REDIS_REST_URL / _TOKEN)
// Without them the forum answers 503 "not_configured" and the page says so.
// Errors carry a short "code" (e.g. "cooldown") so the page can show them in
// the reader's language.
//
// Moderation: set FORUM_ADMIN_PASSWORD in the Vercel project's Environment
// Variables. Whoever knows it can delete posts and replies. It lives only in
// Vercel's settings, never in this code, so it isn't visible on GitHub.

const DB_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const DB_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const ADMIN_PASSWORD = process.env.FORUM_ADMIN_PASSWORD;
const crypto = require("crypto");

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

// Compare passwords in constant time, so the time taken doesn't leak how many
// characters were right. Hashing first makes both sides the same length.
function passwordOk(given) {
  if (!ADMIN_PASSWORD || typeof given !== "string") return false;
  const hash = s => crypto.createHash("sha256").update(s).digest();
  return crypto.timingSafeEqual(hash(given), hash(ADMIN_PASSWORD));
}

async function moderate(b, visitor, res) {
  if (!ADMIN_PASSWORD) return res.status(403).json({ code: "mod_off", error: "Moderation isn't set up (no FORUM_ADMIN_PASSWORD)." });
  // Wrong guesses: one try per 5 s per visitor, so nobody can guess quickly
  if (!(await redis("SET", `badpw:${visitor}`, "1", "EX", "5", "NX")))
    return res.status(429).json({ code: "mod_wait", error: "Too many tries. Wait a few seconds." });
  if (!passwordOk(b.password)) return res.status(401).json({ code: "mod_wrong", error: "Wrong moderator password." });
  await redis("DEL", `badpw:${visitor}`);                     // right password: no wait
  if (b.check_only) return res.status(200).json({ ok: true });  // just checking the password

  const id = Number(b.post_id);
  const raw = await redis("GET", `post:${id}`);
  if (!raw) return res.status(404).json({ code: "not_found", error: "That post no longer exists." });
  if (b.reply_index === undefined || b.reply_index === null) {
    await redis("DEL", `post:${id}`);                         // the whole post
    await redis("LREM", "posts", "0", String(id));
  } else {
    const post = JSON.parse(raw);                             // one reply
    post.replies.splice(Number(b.reply_index), 1);
    await redis("SET", `post:${id}`, JSON.stringify(post));
  }
  return res.status(200).json({ ok: true });
}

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

    const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const visitor = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
    if (b.action === "delete") return await moderate(b, visitor, res);

    // ---------- Check the input first ----------
    const author = clean(b.author, LIMITS.author) || "Anonymous";
    const body = clean(b.body, LIMITS.body);
    if (!body) return res.status(400).json({ code: "no_body", error: "Write a message first." });

    let post = null;
    if (b.action === "post") {
      const title = clean(b.title, LIMITS.title);
      if (!title) return res.status(400).json({ code: "no_title", error: "A post needs a title." });
      post = { title };
    } else if (b.action === "reply") {
      const raw = await redis("GET", `post:${Number(b.post_id)}`);
      if (!raw) return res.status(404).json({ code: "not_found", error: "That post no longer exists." });
      post = JSON.parse(raw);
    } else {
      return res.status(400).json({ code: "bad_action", error: "Unknown action." });
    }

    // ---------- Slow down spam: one message per visitor every 30 s ----------
    // "SET key value EX 30 NX" only succeeds if the key doesn't exist yet,
    // and the key deletes itself after 30 seconds.
    const allowed = await redis("SET", `cooldown:${visitor}`, "1", "EX", String(COOLDOWN_SECONDS), "NX");
    if (!allowed) return res.status(429).json({ code: "cooldown", error: `Please wait ${COOLDOWN_SECONDS} s between posts.` });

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
    return res.status(500).json({ code: "generic", error: "Something went wrong. Please try again." });
  }
};
