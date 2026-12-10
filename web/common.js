// Our Carbon Footprint: code shared by every page.
// Each page loads this file first, then its own script.

const SOURCES = {                      // OWID column -> [label, colour]
  coal_co2:           ["Coal",           "#4b4b4b"],
  oil_co2:            ["Oil",            "#c0603a"],
  gas_co2:            ["Gas",            "#3b82c4"],
  cement_co2:         ["Cement",         "#a39e93"],
  flaring_co2:        ["Flaring",        "#e0a526"],
  other_industry_co2: ["Other industry", "#7a5ea8"],
};

// Countries with no CO2 figures of their own: iso -> [name, counted in]
const NO_SEPARATE_DATA = {
  MCO: ["Monaco", "FRA"],
  SMR: ["San Marino", "ITA"],
  VAT: ["Vatican City", "ITA"],
};

// ---------- Loading data (each file is fetched once, then reused) ----------
const _cache = {};
function getJSON(url) {
  _cache[url] ??= fetch(url).then(r => {
    if (!r.ok) throw new Error(`${url}: ${r.status}`);
    return r.json();
  });
  return _cache[url];
}

async function getCSV(url) {
  // Simple CSV reader: our file has no quoted fields
  const text = await (await fetch(url)).text();
  const [header, ...lines] = text.trim().split("\n");
  const cols = header.split(",");
  return lines.map(line => {
    const cells = line.split(",");
    const row = {};
    cols.forEach((c, i) => {
      const v = cells[i];
      row[c] = v === "" ? null : (isNaN(v) ? v : Number(v));
    });
    return row;
  });
}

// ---------- Small helpers ----------
const fmt = (n, digits = 1) =>
  n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });

// Turn user text into safe HTML text (so "<script>" shows as text, never runs)
const esc = s => String(s).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const countryUrl = iso => `country.html?iso=${encodeURIComponent(iso)}`;

// ---------- Colours: the "OrRd" scale on a log axis ----------
const ORRD = ["#fff7ec", "#fee8c8", "#fdd49e", "#fdbb84", "#fc8d59",
              "#ef6548", "#d7301f", "#b30000", "#7f0000"];
const LOG_MIN = -1, LOG_MAX = 4;          // 0.1 Mt ... 10,000 Mt
// The same scale written out for Plotly, as [position 0..1, colour] pairs.
// (Plotly's JavaScript version has no built-in "OrRd"; given an unknown name
// it silently uses its default red-blue scale.)
const ORRD_PLOTLY = ORRD.map((c, i) => [i / (ORRD.length - 1), c]);

function orrd(t) {                        // t from 0 to 1 -> [r, g, b]
  t = Math.min(1, Math.max(0, t)) * (ORRD.length - 1);
  const i = Math.min(Math.floor(t), ORRD.length - 2), f = t - i;
  const a = hexToRgb(ORRD[i]), b = hexToRgb(ORRD[i + 1]);
  return a.map((v, k) => Math.round(v + (b[k] - v) * f));
}
function hexToRgb(h) { return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); }
const emissionColor = (mt, alpha = 1) => {
  const [r, g, b] = orrd((Math.log10(mt) - LOG_MIN) / (LOG_MAX - LOG_MIN));
  return `rgba(${r},${g},${b},${alpha})`;
};

// ---------- The what-if algorithm ----------
// For each source: adjusted[t] = forecast[t] * (1 + rate) ^ (years since last data)
// A rate of -10 means "10% less each year than the trend would give".
function applyScenario(sources, rates) {
  const out = {};
  for (const [src, d] of Object.entries(sources)) {
    const last = d.years[d.years.length - 1];
    out[src] = d.forecast.map((v, i) =>
      v * Math.pow(1 + (rates[src] || 0) / 100, d.f_years[i] - last));
  }
  return out;
}
const sumArrays = arrays => arrays[0].map((_, i) => arrays.reduce((s, a) => s + a[i], 0));

// ---------- Page frame: sidebar + header ----------
const PAGES = [
  ["index.html",       "globe",     "Home"],
  ["leaderboard.html", "podium",    "Leaderboard"],
  ["articles.html",    "newspaper", "Articles"],
  ["community.html",   "chat",      "Community"],
];

function renderSidebar(active) {
  document.getElementById("sidebar").innerHTML = `
    <a class="logo" href="index.html"><img src="assets/logo_wordmark.svg" alt="Our Carbon Footprint"></a>
    <nav>${PAGES.map(([href, icon, label]) => `
      <a href="${href}" class="${label === active ? "active" : ""}">
        <img src="assets/${icon}.svg" alt=""> ${label}</a>`).join("")}
    </nav>`;
}

function pageHeader(icon, title, subtitle = "") {
  return `<div class="page-head"><img src="assets/${icon}.svg" alt=""><h1>${title}</h1></div>
          ${subtitle ? `<p class="subtitle">${subtitle}</p>` : ""}`;
}

// Plotly settings shared by every chart
const PLOT_LAYOUT = {
  paper_bgcolor: "rgba(0,0,0,0)", plot_bgcolor: "rgba(0,0,0,0)",
  font: { family: "system-ui, sans-serif", color: "#1f2328" },
  margin: { l: 60, r: 10, t: 10, b: 40 }, hovermode: "x unified",
  legend: { orientation: "h", y: 1.1 },
};
const PLOT_CONFIG = { displaylogo: false, responsive: true };
