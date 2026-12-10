// Our Carbon Footprint: code shared by every page.
// Each page loads web/i18n.js (translations), then this file, then its own script.

// ---------- Light or dark? (the last choice, else the computer's setting) ----------
const THEME = localStorage.getItem("theme") ||
  (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
document.documentElement.dataset.theme = THEME;      // style.css switches colours on this
function setTheme(theme) {
  localStorage.setItem("theme", theme);
  location.reload();                                 // charts are redrawn in the new colours
}
// Read a colour from style.css, e.g. cssVar("--text"), so charts match the theme
const cssVar = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const SOURCES = {                      // OWID column -> [label in the chosen language, colour]
  coal_co2:           [t("src.coal_co2"),           "#4b4b4b"],
  oil_co2:            [t("src.oil_co2"),            "#c0603a"],
  gas_co2:            [t("src.gas_co2"),            "#3b82c4"],
  cement_co2:         [t("src.cement_co2"),         "#a39e93"],
  flaring_co2:        [t("src.flaring_co2"),        "#e0a526"],
  other_industry_co2: [t("src.other_industry_co2"), "#7a5ea8"],
};

// Countries with no CO2 figures of their own: iso -> [name, counted in]
const NO_SEPARATE_DATA = {
  MCO: ["Monaco", "FRA"],
  SMR: ["San Marino", "ITA"],
  VAT: ["Vatican City", "ITA"],
};

// Countries that no longer exist. Our World in Data splits their history over
// today's borders (Russia and Ukraine both have figures for 1950), so for the
// years each one existed the map adds its parts up and shows them as one.
// Years are inclusive: the Soviet Union is shown from 1922 to 1991.
const HISTORICAL = [
  { id: "SUN", from: 1922, to: 1991, members: ["RUS", "UKR", "BLR", "KAZ", "UZB", "TKM", "KGZ", "TJK",
                                              "AZE", "ARM", "GEO", "MDA", "LTU", "LVA", "EST"] },
  { id: "YUG", from: 1918, to: 1991, members: ["SRB", "HRV", "SVN", "BIH", "MKD", "MNE", "KOS"] },
  { id: "SCG", from: 1992, to: 2005, members: ["SRB", "MNE", "KOS"] },
  { id: "CSK", from: 1918, to: 1992, members: ["CZE", "SVK"] },
  { id: "SDN", from: 1956, to: 2010, members: ["SDN", "SSD"] },
  { id: "PAK", from: 1947, to: 1970, members: ["PAK", "BGD"] },
  { id: "ETH", from: 1952, to: 1992, members: ["ETH", "ERI"] },
];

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
// Numbers in the reader's style: 12,417.5 (English) / 12.417,5 (Spanish)
const fmt = (n, digits = 1) =>
  n.toLocaleString(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits,
                             useGrouping: "always" });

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
const PAGES = [                    // [file, icon, id, text key]
  ["index.html",       "globe",     "Home",        "nav.home"],
  ["leaderboard.html", "podium",    "Leaderboard", "nav.leaderboard"],
  ["compare.html",     "compare",   "Compare",     "nav.compare"],
  ["footprint.html",   "footprint", "Footprint",   "nav.footprint"],
  ["accuracy.html",    "target",    "Accuracy",    "nav.accuracy"],
  ["articles.html",    "newspaper", "Articles",    "nav.articles"],
  ["community.html",   "chat",      "Community",   "nav.community"],
];
const MOON = `<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"
  fill="#f2c94c" stroke="#b8902a" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const SUN = `<svg viewBox="0 0 24 24"><g stroke="#e0a526" stroke-width="2" stroke-linecap="round">
  <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g>
  <circle cx="12" cy="12" r="4.6" fill="#f2c94c" stroke="#b8902a" stroke-width="1.2"/></svg>`;

function renderSidebar(active) {
  document.getElementById("sidebar").innerHTML = `
    <a class="logo" href="index.html"><img class="light" src="assets/logo_wordmark.svg" alt="${t("site.name")}"><img
       class="dark" src="assets/logo_wordmark_dark.svg" alt="${t("site.name")}"></a>
    <nav>${PAGES.map(([href, icon, id, key]) => `
      <a href="${href}" class="${id === active ? "active" : ""}">
        <img src="assets/${icon}.svg" alt=""> ${t(key)}</a>`).join("")}
    </nav>
    <label class="lang"><span>${t("lang.label")}</span>
      <select id="lang-select">${Object.entries(LANGS).map(([code, name]) =>
        `<option value="${code}" ${code === LANG ? "selected" : ""}>${name}</option>`).join("")}
      </select></label>
    <button class="theme" id="theme-btn">${THEME === "dark" ? SUN + t("theme.light") : MOON + t("theme.dark")}</button>`;
  document.getElementById("lang-select").addEventListener("change", e => setLang(e.target.value));
  document.getElementById("theme-btn").onclick = () => setTheme(THEME === "dark" ? "light" : "dark");
  applyI18n();                       // fill in the page's own data-i18n text too
}

function pageHeader(icon, title, subtitle = "") {
  return `<div class="page-head"><img src="assets/${icon}.svg" alt=""><h1>${title}</h1></div>
          ${subtitle ? `<p class="subtitle">${subtitle}</p>` : ""}`;
}

// Plotly settings shared by every chart
const PLOT_LAYOUT = {
  separators: LANG === "es" ? ",." : ".,",       // decimal mark, then thousands mark
  paper_bgcolor: "rgba(0,0,0,0)", plot_bgcolor: "rgba(0,0,0,0)",
  font: { family: "system-ui, sans-serif", color: cssVar("--text") },
  hoverlabel: { bgcolor: cssVar("--card"), bordercolor: cssVar("--border"), font: { color: cssVar("--text") } },
  // Grid lines in every chart (a "template" still applies when a page sets its own axes)
  template: { layout: { xaxis: { gridcolor: cssVar("--grid"), zerolinecolor: cssVar("--grid") },
                        yaxis: { gridcolor: cssVar("--grid"), zerolinecolor: cssVar("--grid") } } },
  margin: { l: 60, r: 10, t: 10, b: 40 }, hovermode: "x unified",
  legend: { orientation: "h", y: 1.1 },
};
const PLOT_CONFIG = { displaylogo: false, responsive: true };
