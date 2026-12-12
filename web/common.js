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

// ---------- Empires and countries that no longer exist ----------
// Our World in Data gives every year's figures for TODAY's countries (Ukraine
// has a 1950 value, India a 1900 one). The map can show history instead: for
// the years in this table it adds up the parts of each empire or former union,
// and paints them as one country with one total.
//
// Each member is "ISO first-last": the years (inclusive) that today's country
// was part of it, mostly ending the year before independence. From 1886 the map
// draws the borders of the time, and a unit belongs to the empire that ruled the
// today's-country covering most of it. (Before 1886 the border maps say who ruled
// what themselves: see prepare_history.py.) A "home" country (Britain for the
// British Empire) is included whenever at least one other member is.
const HISTORICAL = [
  // ----- Colonial empires -----
  { id: "GBR", home: "GBR", members: `IRL 1750-1921 CAN 1763-1930 AUS 1788-1930 NZL 1840-1930
      ZAF 1806-1930 IND 1858-1946 PAK 1858-1946 BGD 1858-1946 MMR 1886-1947 LKA 1815-1947 MYS 1874-1956
      SGP 1819-1962 BRN 1888-1983 MDV 1887-1964 EGY 1882-1921 SDN 1899-1955 SSD 1899-1955 NGA 1900-1959
      GHA 1874-1956 SLE 1808-1960 GMB 1821-1964 KEN 1895-1962 UGA 1894-1961 TZA 1919-1960 ZMB 1891-1963
      ZWE 1890-1964 MWI 1891-1963 BWA 1885-1965 LSO 1868-1965 SWZ 1903-1967 MUS 1810-1967 SYC 1814-1975
      CYP 1878-1959 MLT 1800-1963 IRQ 1920-1931 JOR 1921-1945 ISR 1920-1947 PSE 1920-1947 KWT 1899-1960
      BHR 1861-1970 QAT 1916-1970 ARE 1820-1970 JAM 1750-1961 TTO 1797-1961 BHS 1750-1972 BRB 1750-1965
      GUY 1814-1965 BLZ 1862-1980 ATG 1750-1980 KNA 1750-1982 LCA 1814-1978 VCT 1763-1978 GRD 1763-1973
      DMA 1763-1977 FJI 1874-1969 SLB 1893-1977 KIR 1892-1978` },
  { id: "FRA", home: "FRA", members: `DZA 1830-1961 TUN 1881-1955 MAR 1912-1955 SEN 1854-1959 MLI 1892-1959
      MRT 1903-1959 GIN 1891-1957 CIV 1893-1959 BFA 1896-1959 NER 1900-1959 BEN 1894-1959 TGO 1919-1959
      CMR 1919-1959 TCD 1900-1959 CAF 1903-1959 COG 1880-1959 GAB 1885-1959 MDG 1896-1959 COM 1886-1974
      DJI 1896-1976 VNM 1887-1953 LAO 1893-1952 KHM 1863-1952 SYR 1920-1945 LBN 1920-1942 HTI 1750-1803` },
  { id: "ESP", home: "ESP", members: `MEX 1750-1820 GTM 1750-1820 HND 1750-1820 SLV 1750-1820 NIC 1750-1820
      CRI 1750-1820 PAN 1750-1820 COL 1750-1818 VEN 1750-1820 ECU 1750-1821 PER 1750-1823 BOL 1750-1824
      CHL 1750-1817 ARG 1750-1815 PRY 1750-1810 URY 1750-1813 CUB 1750-1897 DOM 1750-1794 PHL 1750-1897
      GNQ 1778-1967` },
  { id: "PRT", home: "PRT", members: `BRA 1750-1821 AGO 1750-1974 MOZ 1750-1974 GNB 1750-1973 CPV 1750-1974
      STP 1750-1974 TLS 1750-1974` },
  { id: "NLD", home: "NLD", members: `IDN 1800-1948 SUR 1750-1974` },
  { id: "BEL", home: "BEL", members: `COD 1908-1959 RWA 1916-1961 BDI 1916-1961` },
  { id: "ITA", home: "ITA", members: `LBY 1912-1942 ERI 1890-1940 SOM 1889-1940 ETH 1936-1940 ALB 1939-1942` },
  { id: "DEU", home: "DEU", members: `NAM 1884-1914 TZA 1885-1918 RWA 1885-1915 BDI 1885-1915 CMR 1884-1915
      TGO 1884-1914` },
  { id: "JPN", home: "JPN", members: `KOR 1910-1944 PRK 1910-1944 TWN 1895-1944` },
  { id: "USA", home: "USA", members: `PHL 1898-1945` },
  // ----- Land empires -----
  { id: "RUE", home: "RUS", members: `UKR 1750-1917 BLR 1795-1917 LTU 1795-1917 LVA 1795-1917 EST 1750-1917
      FIN 1809-1917 MDA 1812-1917 GEO 1801-1917 ARM 1828-1917 AZE 1813-1917 KAZ 1847-1917 UZB 1876-1917
      TKM 1885-1917 KGZ 1876-1917 TJK 1868-1917` },
  { id: "OTT", home: "TUR", members: `EGY 1750-1881 SYR 1750-1917 LBN 1750-1917 IRQ 1750-1917 ISR 1750-1917
      PSE 1750-1917 JOR 1750-1917 LBY 1750-1911 TUN 1750-1880 DZA 1750-1829 BGR 1750-1877 SRB 1750-1814
      GRC 1750-1829 ALB 1750-1911 MKD 1750-1911 BIH 1750-1877 CYP 1750-1877` },
  { id: "HAB", home: "AUT", members: `HUN 1750-1918 CZE 1750-1918 SVK 1750-1918 SVN 1750-1918 HRV 1750-1918
      BIH 1878-1918` },
  { id: "QIN", home: "CHN", members: `MNG 1750-1911 TWN 1750-1894` },
  // ----- Unions that split up -----
  { id: "SUN", members: `RUS 1922-1991 UKR 1922-1991 BLR 1922-1991 KAZ 1922-1991 UZB 1922-1991
      TKM 1922-1991 KGZ 1922-1991 TJK 1922-1991 AZE 1922-1991 ARM 1922-1991 GEO 1922-1991 MDA 1940-1991
      LTU 1940-1991 LVA 1940-1991 EST 1940-1991` },
  { id: "YUG", members: `SRB 1919-1991 HRV 1919-1991 SVN 1919-1991 BIH 1919-1991 MKD 1919-1991
      MNE 1919-1991 KOS 1919-1991` },
  { id: "SCG", members: `SRB 1992-2005 MNE 1992-2005 KOS 1992-2005` },
  { id: "CSK", members: `CZE 1919-1992 SVK 1919-1992` },
  { id: "SDN", members: `SDN 1956-2010 SSD 1956-2010` },
  { id: "PAK", members: `PAK 1947-1970 BGD 1947-1970` },
  { id: "ETH", members: `ETH 1952-1992 ERI 1952-1992` },
  // ----- Wartime occupations (the pieces come from wars.py, through the border data) -----
  { id: "NAZ", home: "DEU", members: `` },
].map(u => {                       // "UKR 1922-1991 ..." -> [{ iso: "UKR", from: 1922, to: 1991 }, ...]
  const words = u.members.trim() ? u.members.trim().split(/\s+/) : [], members = [];
  for (let i = 0; i < words.length; i += 2) {
    const [from, to] = words[i + 1].split("-").map(Number);
    members.push({ iso: words[i], from, to });
  }
  return { ...u, members };
});

// Names of the time for historical units, by the name the border data gives
// them: name -> [[first year, last year, text key in i18n.js], ...]
const ERA_NAMES = {
  "Manchu Empire":              [[1750, 1911, "era.qing"]],
  "Qing Empire":                [[1750, 1911, "era.qing"]],
  "China":                      [[1750, 1911, "era.qing"], [1912, 1948, "era.roc"], [1949, 2100, "era.prc"]],
  "Taiwan":                     [[1949, 2100, "era.rocTaiwan"]],
  "Holy Roman Empire":          [[1750, 1806, "era.hre"]],
  "Prussia":                    [[1750, 1870, "era.prussia"]],
  "Germany":                    [[1871, 1918, "era.germanEmpire"]],
  "Germany (Prussia)":          [[1871, 1918, "era.germanEmpire"], [1919, 1932, "era.weimar"], [1933, 1945, "era.nazi"]],
  "German Federal Republic":    [[1945, 1948, "era.occWest"], [1949, 1990, "era.frg"], [1991, 2100, "era.germany"]],
  "German Democratic Republic": [[1945, 1948, "era.occEast"], [1949, 1990, "era.gdr"]],
  "Russian Empire":             [[1750, 1917, "era.russianEmpire"]],
  "Russia (Soviet Union)":      [[1750, 1916, "era.russianEmpire"], [1917, 1921, "era.sovietRussia"],
                                 [1922, 1991, "era.ussr"], [1992, 2100, "era.russia"]],
  "Ottoman Empire":             [[1750, 1922, "era.ottoman"]],
  "Turkey (Ottoman Empire)":    [[1750, 1922, "era.ottoman"], [1923, 2100, "era.turkey"]],
  "Austrian Empire":            [[1750, 1866, "era.austrianEmpire"]],
  "Austria Hungary":            [[1867, 1918, "era.austriaHungary"]],
  "Austria-Hungary":            [[1867, 1918, "era.austriaHungary"]],
  "Tokugawa shogunate":         [[1750, 1867, "era.tokugawa"]],
  "Japan":                      [[1750, 1867, "era.tokugawa"], [1868, 1946, "era.japanEmpire"], [1947, 2100, "era.japan"]],
  "Imperial Japan":             [[1868, 1946, "era.japanEmpire"]],
  "Mughal Empire":              [[1750, 1857, "era.mughal"]],
  "British East India Company": [[1750, 1857, "era.eic"]],
  "British Raj":                [[1858, 1947, "era.raj"]],
  "India":                      [[1858, 1946, "era.raj"]],
  "Iran (Persia)":              [[1750, 1934, "era.persia"], [1935, 2100, "era.iran"]],
  "Persia":                     [[1750, 1934, "era.persia"]],
  "Thailand":                   [[1750, 1938, "era.siam"], [1939, 2100, "era.thailand"]],
  "Siam":                       [[1750, 1938, "era.siam"]],
  "Korea":                      [[1750, 1896, "era.joseon"], [1897, 1910, "era.koreanEmpire"]],
  "Italy/Sardinia":             [[1861, 1945, "era.italyKingdom"], [1946, 2100, "era.italy"]],
  "United States of America":   [[1776, 2100, "era.usa"]],
  "United States":              [[1776, 2100, "era.usa"]],
  "British American colonies":  [[1750, 1775, "era.thirteen"]],
  "Yugoslavia":                 [[1919, 1991, "era.yugoslavia"], [1992, 2005, "era.serbiaMontenegro"]],
  "Czechoslovakia":             [[1919, 1992, "era.czechoslovakia"]],
};

const HISTORICAL_BY_ID = Object.fromEntries(HISTORICAL.map(u => [u.id, u]));

// Which empire or union was each country part of in a given year?
// Returns { iso: { u, from, to } }, where u is the HISTORICAL entry.
function historyIn(year) {
  const out = {};
  for (const u of HISTORICAL) {
    const now = u.members.filter(m => year >= m.from && year <= m.to);
    if (!now.length) continue;
    for (const m of now) out[m.iso] = { u, from: m.from, to: m.to };
    if (u.home) {                    // the home country, for as long as it has a member
      const all = u.members.filter(m => m.iso !== u.home);
      out[u.home] = { u, from: Math.min(...all.map(m => m.from)), to: Math.max(...all.map(m => m.to)),
                      home: true };
    }
  }
  return out;
}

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
  ["sources.html",     "book",      "Sources",     "nav.sources"],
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

// Charts with years along the bottom: whole years only, never "2017.5"
const YEAR_X = { tickformat: "d", hoverformat: "d" };
// Values in the hover box: rounded ("248.3", not "248.344" or "10.6748k")
const VALUE_Y = { hoverformat: ",.1f" };
// Zoomed in to a few years, Plotly would put ticks at half years: use one tick a year then
function keepWholeYears(id) {
  const el = document.getElementById(id);
  if (el.dataset.wholeYears) return;
  el.dataset.wholeYears = "1";
  el.on("plotly_relayout", () => {
    const r = el.layout.xaxis?.range;
    if (!r) return;
    const close = r[1] - r[0] < 10, yearly = el.layout.xaxis.tickmode === "linear";
    if (close && !yearly) Plotly.relayout(el, { "xaxis.tickmode": "linear", "xaxis.tick0": 0, "xaxis.dtick": 1 });
    if (!close && yearly) Plotly.relayout(el, { "xaxis.tickmode": "auto", "xaxis.dtick": null });
  });
}
