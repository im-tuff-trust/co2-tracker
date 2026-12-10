// Translations. Every piece of text on the site lives here, in three languages.
//
//   t("home.top", { year: 2025 })  ->  "Biggest emitters, 2025"
//
// In HTML, an element with data-i18n="key" gets its text filled in
// automatically (data-i18n-placeholder does the same for placeholders).
// To add a language: add it to LANGS and give every key a value for it.
// A missing key falls back to English.

const LANGS = { en: "English", zh: "中文", es: "Español" };

const STRINGS = {
  // ---------- Everywhere ----------
  "site.name":        { en: "Our Carbon Footprint", zh: "我们的碳足迹", es: "Nuestra huella de carbono" },
  "nav.home":         { en: "Home", zh: "首页", es: "Inicio" },
  "nav.leaderboard":  { en: "Leaderboard", zh: "排行榜", es: "Clasificación" },
  "nav.articles":     { en: "Articles", zh: "文章", es: "Artículos" },
  "nav.community":    { en: "Community", zh: "社区", es: "Comunidad" },
  "lang.label":       { en: "Language", zh: "语言", es: "Idioma" },
  "unit.mt":          { en: "Mt CO₂", zh: "百万吨 CO₂", es: "Mt CO₂" },
  "unit.mtShort":     { en: "Mt", zh: "百万吨", es: "Mt" },
  "unit.pp":          { en: "t CO₂ per person", zh: "人均吨 CO₂", es: "t CO₂ por persona" },
  "back.map":         { en: "← World map", zh: "← 世界地图", es: "← Mapa mundial" },
  "noSeparateData":   { en: "No separate data", zh: "无单独数据", es: "Sin datos propios" },

  "src.coal_co2":           { en: "Coal", zh: "煤炭", es: "Carbón" },
  "src.oil_co2":            { en: "Oil", zh: "石油", es: "Petróleo" },
  "src.gas_co2":            { en: "Gas", zh: "天然气", es: "Gas" },
  "src.cement_co2":         { en: "Cement", zh: "水泥", es: "Cemento" },
  "src.flaring_co2":        { en: "Flaring", zh: "火炬燃烧", es: "Quema en antorcha" },
  "src.other_industry_co2": { en: "Other industry", zh: "其他工业", es: "Otra industria" },

  // ---------- Home ----------
  "home.subtitle": {
    en: "Where the world's carbon emissions are heading. Click any country to see its forecast to {year} and test “what if?” scenarios.",
    zh: "世界碳排放将走向何方？点击任意国家，查看其到 {year} 年的预测，并尝试“如果……会怎样？”情景。",
    es: "Hacia dónde van las emisiones de carbono del mundo. Haz clic en un país para ver su pronóstico hasta {year} y probar escenarios «¿y si…?».",
  },
  "home.2d":          { en: "2D map", zh: "平面地图", es: "Mapa 2D" },
  "home.3d":          { en: "3D globe", zh: "3D 地球", es: "Globo 3D" },
  "home.find":        { en: "Find a country", zh: "查找国家", es: "Buscar un país" },
  "home.findHint":    { en: "Type a name…", zh: "输入名称…", es: "Escribe un nombre…" },
  "home.top":         { en: "Biggest emitters, {year}", zh: "{year} 年最大排放国", es: "Mayores emisores, {year}" },
  "home.caption": {
    en: "Colour = fossil CO₂ emissions in {year} (log scale). Small countries are dots. Data: Our World in Data. Outlines: Natural Earth. Satellite image: NASA Blue Marble.",
    zh: "颜色 = {year} 年化石燃料 CO₂ 排放量（对数刻度）。小国以圆点表示。数据：Our World in Data。边界：Natural Earth。卫星图像：NASA Blue Marble。",
    es: "Color = emisiones de CO₂ fósil en {year} (escala logarítmica). Los países pequeños son puntos. Datos: Our World in Data. Contornos: Natural Earth. Imagen satelital: NASA Blue Marble.",
  },

  // ---------- Country page ----------
  "country.rank": {
    en: "#{rank} emitter in the world · {share} of global fossil CO₂",
    zh: "全球第 {rank} 大排放国 · 占全球化石燃料 CO₂ 的 {share}",
    es: "N.º {rank} en emisiones del mundo · {share} del CO₂ fósil mundial",
  },
  "country.notFound":   { en: "Country not found", zh: "未找到该国家", es: "País no encontrado" },
  "country.backFull":   { en: "← Back to the world map", zh: "← 返回世界地图", es: "← Volver al mapa mundial" },
  "country.noData": {
    en: "<b>{name} has no separate CO₂ figures.</b> Our World in Data counts its emissions as part of <b>{host}</b>.",
    zh: "<b>{name}没有单独的 CO₂ 数据。</b>Our World in Data 将其排放计入<b>{host}</b>。",
    es: "<b>{name} no tiene cifras propias de CO₂.</b> Our World in Data cuenta sus emisiones como parte de <b>{host}</b>.",
  },
  "country.seeHost":    { en: "See {host}'s forecast →", zh: "查看{host}的预测 →", es: "Ver el pronóstico de {host} →" },
  "metric.emissionsIn": { en: "Emissions in {year}", zh: "{year} 年排放量", es: "Emisiones en {year}" },
  "metric.forecastFor": { en: "Forecast for {year}", zh: "{year} 年预测", es: "Pronóstico para {year}" },
  "metric.whatIfFor":   { en: "What-if for {year}", zh: "{year} 年情景值", es: "Escenario para {year}" },
  "metric.range":       { en: "Likely range (80%)", zh: "可能范围（80%）", es: "Rango probable (80 %)" },
  "chart.range":        { en: "80% range", zh: "80% 范围", es: "Rango 80 %" },
  "chart.history":      { en: "History", zh: "历史", es: "Historia" },
  "chart.forecast":     { en: "Forecast", zh: "预测", es: "Pronóstico" },
  "chart.whatIf":       { en: "What-if", zh: "情景", es: "Escenario" },
  "chart.bau":          { en: "Business as usual", zh: "照常发展", es: "Sin cambios" },
  "whatif.title":       { en: "What if?", zh: "如果……会怎样？", es: "¿Y si…?" },
  "whatif.intro": {
    en: "Each source starts from its own forecast (business as usual). Move a slider to make that source shrink or grow <b>faster than its trend</b>, by that many percent every year. The chart at the top follows along.",
    zh: "每个排放源都从自身的预测（照常发展）开始。拖动滑块，让该排放源每年以该百分比<b>比趋势更快地</b>减少或增加。上方的图表会随之变化。",
    es: "Cada fuente parte de su propio pronóstico (sin cambios). Mueve un control para que esa fuente baje o suba <b>más rápido que su tendencia</b>, ese porcentaje cada año. El gráfico de arriba se actualiza también.",
  },
  "whatif.perYear":     { en: "{source} (% per year)", zh: "{source}（每年 %）", es: "{source} (% al año)" },
  "whatif.notEnough":   { en: "Not enough data by source for this country.", zh: "该国按排放源划分的数据不足。", es: "No hay suficientes datos por fuente para este país." },
  "whatif.endEmissions":{ en: "{year} emissions", zh: "{year} 年排放量", es: "Emisiones en {year}" },
  "whatif.avoided":     { en: "Total avoided {from}–{to}", zh: "{from}–{to} 年累计减少", es: "Total evitado {from}–{to}" },
  "preset.bau":         { en: "Business as usual", zh: "照常发展", es: "Sin cambios" },
  "preset.coal":        { en: "Coal phase-out", zh: "逐步淘汰煤炭", es: "Abandono del carbón" },
  "preset.cement":      { en: "Green cement", zh: "绿色水泥", es: "Cemento verde" },
  "preset.netzero":     { en: "Net-zero push", zh: "冲刺净零", es: "Impulso a cero neto" },
  "country.caption": {
    en: "Sources are forecast one by one, so their sum can differ a little from the total forecast. The what-if line on the top chart scales the total forecast by the same percentage. Forecast method: final_project.py.",
    zh: "各排放源分别预测，因此其总和可能与总量预测略有差异。上方图表中的情景线按相同百分比缩放总量预测。预测方法：final_project.py。",
    es: "Las fuentes se pronostican una a una, así que su suma puede diferir un poco del pronóstico total. La línea del escenario en el gráfico de arriba escala el pronóstico total en el mismo porcentaje. Método: final_project.py.",
  },

  // ---------- Leaderboard ----------
  "lb.subtitle":   { en: "Who emits the most fossil CO₂ ({year})?", zh: "谁排放的化石燃料 CO₂ 最多（{year} 年）？", es: "¿Quién emite más CO₂ fósil ({year})?" },
  "lb.measure":    { en: "Measure", zh: "指标", es: "Medida" },
  "lb.total":      { en: "Total", zh: "总量", es: "Total" },
  "lb.pp":         { en: "Per person", zh: "人均", es: "Por persona" },
  "lb.big":        { en: "Only countries over 1 million people", zh: "仅显示人口超过 100 万的国家", es: "Solo países con más de 1 millón de habitantes" },
  "lb.bigHelp":    { en: "Per person, tiny oil states and islands fill the top spots.", zh: "按人均计算时，小型产油国和岛国会占据前列。", es: "Por persona, los pequeños estados petroleros e islas ocupan los primeros puestos." },
  "lb.sectors":    { en: "Sectors", zh: "行业", es: "Sectores" },
  "lb.top":        { en: "Show top", zh: "显示前", es: "Mostrar los" },
  "lb.pick":       { en: "Pick at least one sector.", zh: "请至少选择一个行业。", es: "Elige al menos un sector." },
  "lb.click":      { en: "Click a row to open that country's page.", zh: "点击一行以打开该国家的页面。", es: "Haz clic en una fila para abrir la página del país." },
  "lb.country":    { en: "Country", zh: "国家", es: "País" },

  // ---------- Articles ----------
  "art.subtitle":  { en: "Short reads on where emissions come from and how to read the numbers.", zh: "简短读物：排放从何而来，以及如何解读这些数字。", es: "Lecturas breves sobre de dónde vienen las emisiones y cómo leer las cifras." },
  "art.read":      { en: "Read →", zh: "阅读 →", es: "Leer →" },
  "art.all":       { en: "← All articles", zh: "← 全部文章", es: "← Todos los artículos" },

  // ---------- Community ----------
  "com.subtitle":   { en: "Ask questions, share ideas, discuss the data. Be kind.", zh: "提问、分享想法、讨论数据。请友善交流。", es: "Haz preguntas, comparte ideas, comenta los datos. Sé amable." },
  "com.new":        { en: "Write a new post", zh: "发布新帖子", es: "Escribir una publicación" },
  "com.name":       { en: "Your name", zh: "你的名字", es: "Tu nombre" },
  "com.nameHint":   { en: "Anonymous", zh: "匿名", es: "Anónimo" },
  "com.titleField": { en: "Title", zh: "标题", es: "Título" },
  "com.message":    { en: "Message", zh: "内容", es: "Mensaje" },
  "com.post":       { en: "Post", zh: "发布", es: "Publicar" },
  "com.posted":     { en: "Posted!", zh: "已发布！", es: "¡Publicado!" },
  "com.replies1":   { en: "1 reply", zh: "1 条回复", es: "1 respuesta" },
  "com.replies":    { en: "{n} replies", zh: "{n} 条回复", es: "{n} respuestas" },
  "com.yourNameOpt":{ en: "Your name (optional)", zh: "你的名字（可选）", es: "Tu nombre (opcional)" },
  "com.writeReply": { en: "Write a reply…", zh: "写下回复…", es: "Escribe una respuesta…" },
  "com.reply":      { en: "Reply", zh: "回复", es: "Responder" },
  "com.none":       { en: "No posts yet. Be the first!", zh: "还没有帖子。来发第一帖吧！", es: "Aún no hay publicaciones. ¡Sé el primero!" },
  "com.notConnected": {
    en: "The forum isn't connected to a database yet, so posts can't be saved. (Site owner: connect Upstash Redis in the Vercel dashboard, then redeploy.)",
    zh: "论坛尚未连接数据库，因此无法保存帖子。（网站管理员：请在 Vercel 控制台连接 Upstash Redis，然后重新部署。）",
    es: "El foro aún no está conectado a una base de datos, así que no se pueden guardar publicaciones. (Administrador: conecta Upstash Redis en el panel de Vercel y vuelve a desplegar.)",
  },
  "com.moderator":  { en: "Moderator", zh: "管理员", es: "Moderador" },
  "com.modSignedIn":{ en: "Moderator: signed in (sign out)", zh: "管理员：已登录（退出）", es: "Moderador: sesión iniciada (salir)" },
  "com.modPrompt":  { en: "Moderator password", zh: "管理员密码", es: "Contraseña de moderador" },
  "com.delete":     { en: "Delete", zh: "删除", es: "Eliminar" },
  "com.confirmPost":  { en: "Delete this whole post and its replies?", zh: "删除整个帖子及其所有回复？", es: "¿Eliminar esta publicación y sus respuestas?" },
  "com.confirmReply": { en: "Delete this reply?", zh: "删除这条回复？", es: "¿Eliminar esta respuesta?" },
  // Errors from the server (api/forum.js sends a code; the page translates it)
  "err.no_body":    { en: "Write a message first.", zh: "请先写下内容。", es: "Escribe un mensaje primero." },
  "err.no_title":   { en: "A post needs a title.", zh: "帖子需要标题。", es: "La publicación necesita un título." },
  "err.not_found":  { en: "That post no longer exists.", zh: "该帖子已不存在。", es: "Esa publicación ya no existe." },
  "err.cooldown":   { en: "Please wait 30 s between posts.", zh: "请在两次发帖之间等待 30 秒。", es: "Espera 30 s entre publicaciones." },
  "err.mod_off":    { en: "Moderation isn't set up yet.", zh: "尚未设置管理功能。", es: "La moderación aún no está configurada." },
  "err.mod_wait":   { en: "Too many tries. Wait a few seconds.", zh: "尝试次数过多，请稍等几秒。", es: "Demasiados intentos. Espera unos segundos." },
  "err.mod_wrong":  { en: "Wrong moderator password.", zh: "管理员密码错误。", es: "Contraseña de moderador incorrecta." },
  "err.generic":    { en: "Something went wrong. Please try again.", zh: "出了点问题，请重试。", es: "Algo salió mal. Inténtalo de nuevo." },

  // ---------- 404 ----------
  "nf.title":  { en: "This page fell off the map", zh: "这个页面从地图上消失了", es: "Esta página se cayó del mapa" },
  "nf.text":   { en: "We couldn't find that page. Maybe it was a typo, or the link is old.", zh: "找不到该页面。可能是输入有误，或者链接已过期。", es: "No encontramos esa página. Quizás fue un error al escribir o el enlace es antiguo." },
  "nf.back":   { en: "← Back to the world map", zh: "← 返回世界地图", es: "← Volver al mapa mundial" },
};

// ---------- Which language? ----------
// 1) ?lang=zh in the address  2) the last choice  3) the browser's language  4) English
function currentLang() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (LANGS[fromUrl]) { localStorage.setItem("lang", fromUrl); return fromUrl; }
  const saved = localStorage.getItem("lang");
  if (LANGS[saved]) return saved;
  const browser = (navigator.language || "en").slice(0, 2);
  return LANGS[browser] ? browser : "en";
}
const LANG = currentLang();
document.documentElement.lang = LANG === "zh" ? "zh-Hans" : LANG;

function setLang(lang) {
  localStorage.setItem("lang", lang);
  const url = new URL(location.href);
  url.searchParams.delete("lang");
  location.href = url;                       // reload in the new language
}

// Number and date formats for each language (12,417.5 / 12.417,5)
const LOCALE = { en: "en-US", zh: "zh-CN", es: "es-ES" }[LANG];

// ---------- Look up text ----------
function t(key, vars = {}) {
  const entry = STRINGS[key];
  let text = entry ? (entry[LANG] ?? entry.en) : key;
  for (const [k, v] of Object.entries(vars)) text = text.replaceAll(`{${k}}`, v);
  return text;
}

// Fill in every element marked with data-i18n / data-i18n-placeholder / data-i18n-html
function applyI18n(root = document) {
  root.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  root.querySelectorAll("[data-i18n-html]").forEach(el => el.innerHTML = t(el.dataset.i18nHtml));
  root.querySelectorAll("[data-i18n-placeholder]").forEach(el => el.placeholder = t(el.dataset.i18nPlaceholder));
}

// ---------- Country names ----------
// The browser knows every country's name in every language (Intl.DisplayNames).
// It needs 2-letter codes (CN), our data uses 3-letter ones (CHN): data/iso2.json maps them.
let _iso2 = {};
const _regionNames = LANG === "en" ? null : new Intl.DisplayNames([LOCALE], { type: "region" });
async function loadCountryNames() {
  if (_regionNames) _iso2 = await getJSON("data/iso2.json");
}
function countryName(iso, englishName) {
  const two = _iso2[iso];
  if (!_regionNames || !two) return englishName;
  try {
    const name = _regionNames.of(two);
    return name && name !== two ? name : englishName;
  } catch {
    return englishName;            // an odd code must never break the page
  }
}
