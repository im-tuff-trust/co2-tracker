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
  "unit.tShort":      { en: "t per person", zh: "人均吨", es: "t por persona" },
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

  // ---------- New pages in the menu, dark mode ----------
  "nav.compare":    { en: "Compare", zh: "对比", es: "Comparar" },
  "nav.footprint":  { en: "My footprint", zh: "我的足迹", es: "Mi huella" },
  "nav.accuracy":   { en: "Accuracy", zh: "准确度", es: "Precisión" },
  "nav.sources":    { en: "Sources", zh: "数据来源", es: "Fuentes" },
  // ----- Sources page -----
  "cite.subtitle": { en: "Every dataset, map and study this site uses, with links and licences.", zh: "本站使用的所有数据、地图和研究，附链接和许可。", es: "Todos los datos, mapas y estudios que usa este sitio, con enlaces y licencias." },
  "cite.h.data": { en: "Emissions and population", zh: "排放与人口", es: "Emisiones y población" },
  "cite.h.maps": { en: "Maps and borders", zh: "地图与边界", es: "Mapas y fronteras" },
  "cite.h.footprint": { en: "Footprint calculator", zh: "足迹计算器", es: "Calculadora de huella" },
  "cite.h.software": { en: "Software", zh: "软件", es: "Software" },
  "cite.h.ours": { en: "Download our data", zh: "下载我们的数据", es: "Descarga nuestros datos" },
  "cite.h.citeUs": { en: "How to cite this site", zh: "如何引用本站", es: "Cómo citar este sitio" },
  "cite.licence": { en: "Licence", zh: "许可", es: "Licencia" },
  "cite.l.site": { en: "Website", zh: "网站", es: "Sitio web" },
  "cite.l.file": { en: "Data file (CSV)", zh: "数据文件（CSV）", es: "Archivo de datos (CSV)" },
  "cite.l.paper": { en: "Paper", zh: "论文", es: "Artículo" },
  "cite.l.code": { en: "Code", zh: "代码", es: "Código" },
  "cite.use.owid": { en: "Every country's yearly CO₂ emissions, by fuel, since 1750. All charts, the map and the forecasts are built from it.", zh: "各国自 1750 年以来按燃料划分的年度 CO₂ 排放。所有图表、地图和预测都基于它。", es: "Las emisiones anuales de CO₂ de cada país, por combustible, desde 1750. Todos los gráficos, el mapa y las previsiones se basan en ellas." },
  "cite.use.gcp": { en: "Where Our World in Data's fossil CO₂ figures come from.", zh: "Our World in Data 化石燃料 CO₂ 数据的原始来源。", es: "De donde vienen las cifras de CO₂ fósil de Our World in Data." },
  "cite.use.pop": { en: "Population of each country, for the per-person figures.", zh: "各国人口，用于计算人均数据。", es: "La población de cada país, para las cifras por persona." },
  "cite.use.ne": { en: "Today's country outlines on the map and globe, and for sharing out emissions inside old borders.", zh: "地图和地球仪上今天的国家边界，也用于在旧边界内分配排放。", es: "Los contornos actuales de los países en el mapa y el globo, y para repartir las emisiones dentro de fronteras antiguas." },
  "cite.use.cshapes": { en: "The borders of each year from 1886 to 2019.", zh: "1886 至 2019 年每一年的边界。", es: "Las fronteras de cada año de 1886 a 2019." },
  "cite.use.basemaps": { en: "Borders and rulers from 1750 to 1885 (maps of 1715, 1783, 1800, 1815 and 1880).", zh: "1750 至 1885 年的边界和统治者（1715、1783、1800、1815 和 1880 年的地图）。", es: "Fronteras y gobernantes de 1750 a 1885 (mapas de 1715, 1783, 1800, 1815 y 1880)." },
  "cite.use.wars": { en: "Land occupied in the two world wars, on 1 July of each year. Rough outlines, good to a few tens of kilometres.", zh: "两次世界大战中每年 7 月 1 日的被占领土。轮廓是粗略的，误差约几十公里。", es: "Las tierras ocupadas en las dos guerras mundiales, el 1 de julio de cada año. Contornos aproximados, con unas decenas de kilómetros de margen." },
  "cite.use.nasa": { en: "The satellite image on the 3D globe.", zh: "3D 地球仪上的卫星图像。", es: "La imagen de satélite del globo 3D." },
  "cite.use.uk": { en: "Emissions per kilometre for cars, buses, trains and flights, and per kWh for gas and oil heating.", zh: "汽车、公交、火车和航班每公里的排放，以及燃气和燃油供暖每千瓦时的排放。", es: "Emisiones por kilómetro de coches, autobuses, trenes y vuelos, y por kWh de calefacción de gas y gasóleo." },
  "cite.use.diet": { en: "Yearly emissions of each diet, from heavy meat-eaters to vegans.", zh: "从大量吃肉到纯素的各种饮食的年度排放。", es: "Las emisiones anuales de cada dieta, desde mucha carne hasta vegana." },
  "cite.use.power": { en: "The world-average emissions of a kWh of electricity.", zh: "每千瓦时电力的世界平均排放。", es: "Las emisiones medias mundiales de un kWh de electricidad." },
  "cite.use.target": { en: "The 2.5 tonnes a person by 2030 that fits the 1.5 °C goal.", zh: "符合 1.5 °C 目标的 2030 年人均 2.5 吨。", es: "Las 2,5 toneladas por persona en 2030 compatibles con el objetivo de 1,5 °C." },
  "cite.use.plotly": { en: "The charts and the 2D map.", zh: "图表和 2D 地图。", es: "Los gráficos y el mapa 2D." },
  "cite.use.globe": { en: "The 3D globe.", zh: "3D 地球仪。", es: "El globo 3D." },
  "cite.use.marked": { en: "Turns the articles into web pages.", zh: "把文章转换成网页。", es: "Convierte los artículos en páginas web." },
  "cite.use.python": { en: "Reading the data, the forecasts (ARIMA and exponential smoothing) and the historical borders.", zh: "读取数据、预测（ARIMA 和指数平滑）以及处理历史边界。", es: "Leer los datos, las previsiones (ARIMA y suavizado exponencial) y las fronteras históricas." },
  "cite.oursText": { en: "These files are made from the sources above and updated every week. Please credit those sources too, and keep their licences (the historical borders are CC BY-NC-SA 4.0 and GPL-3.0).", zh: "这些文件由上述来源生成，每周更新。使用时请同时注明上述来源，并遵守其许可（历史边界为 CC BY-NC-SA 4.0 和 GPL-3.0）。", es: "Estos archivos se hacen con las fuentes de arriba y se actualizan cada semana. Cita también esas fuentes y respeta sus licencias (las fronteras históricas son CC BY-NC-SA 4.0 y GPL-3.0)." },
  "cite.d.latest": { en: "The latest year's emissions for every country, as a spreadsheet.", zh: "每个国家最新一年的排放，表格格式。", es: "Las emisiones del último año de cada país, como hoja de cálculo." },
  "cite.d.summary": { en: "Every country's emissions by year, with the forecast to 2035 and its range.", zh: "每个国家的历年排放，以及到 2035 年的预测和范围。", es: "Las emisiones de cada país por año, con la previsión hasta 2035 y su rango." },
  "cite.d.country": { en: "One country in detail: sources (coal, oil, gas...) and population. Change CHN to any country code.", zh: "单个国家的详细数据：来源（煤、石油、天然气……）和人口。把 CHN 换成任何国家代码即可。", es: "Un país en detalle: fuentes (carbón, petróleo, gas...) y población. Cambia CHN por cualquier código de país." },
  "cite.d.accuracy": { en: "How far off the forecast was when tested on the past.", zh: "用历史数据检验时预测的误差。", es: "Cuánto se equivocó la previsión al probarla con el pasado." },
  "cite.d.outlines": { en: "Today's country outlines (GeoJSON).", zh: "今天的国家边界（GeoJSON）。", es: "Los contornos actuales de los países (GeoJSON)." },
  "cite.d.history": { en: "Borders of 1919–1945 with estimated emissions shares. The other eras: 1750-1885, 1886-1918, 1946-2019.", zh: "1919–1945 年的边界及估算的排放份额。其他时期：1750-1885、1886-1918、1946-2019。", es: "Fronteras de 1919–1945 con las partes de emisiones estimadas. Las otras épocas: 1750-1885, 1886-1918, 1946-2019." },
  "cite.codeText": { en: "All the code that makes these files and this site is open:", zh: "生成这些文件和本站的所有代码都是公开的：", es: "Todo el código que crea estos archivos y este sitio es abierto:" },
  "cite.citeTitle": { en: "CO₂ emissions and forecasts by country", zh: "各国 CO₂ 排放与预测", es: "Emisiones de CO₂ y previsiones por país" },
  "cite.citeData": { en: "Data: Our World in Data, Global Carbon Project.", zh: "数据：Our World in Data、Global Carbon Project。", es: "Datos: Our World in Data, Global Carbon Project." },

  "theme.dark":     { en: "Dark mode", zh: "深色模式", es: "Modo oscuro" },
  "theme.light":    { en: "Light mode", zh: "浅色模式", es: "Modo claro" },

  // ---------- Countries that no longer exist (map) ----------
  "hist.GBR": { en: "British Empire", zh: "大英帝国", es: "Imperio británico" },
  "hist.FRA": { en: "French colonial empire", zh: "法兰西殖民帝国", es: "Imperio colonial francés" },
  "hist.ESP": { en: "Spanish Empire", zh: "西班牙帝国", es: "Imperio español" },
  "hist.PRT": { en: "Portuguese Empire", zh: "葡萄牙帝国", es: "Imperio portugués" },
  "hist.NLD": { en: "Dutch colonial empire", zh: "荷兰殖民帝国", es: "Imperio colonial neerlandés" },
  "hist.BEL": { en: "Belgian colonial empire", zh: "比利时殖民帝国", es: "Imperio colonial belga" },
  "hist.ITA": { en: "Italian Empire", zh: "意大利帝国", es: "Imperio italiano" },
  "hist.DEU": { en: "German Empire", zh: "德意志帝国", es: "Imperio alemán" },
  "hist.NAZ": { en: "Nazi Germany and the land it occupied", zh: "纳粹德国及其占领区", es: "Alemania nazi y las tierras que ocupó" },
  "hist.JPN": { en: "Empire of Japan", zh: "大日本帝国", es: "Imperio del Japón" },
  "hist.USA": { en: "United States and its colonies", zh: "美国及其殖民地", es: "Estados Unidos y sus colonias" },
  "hist.RUE": { en: "Russian Empire", zh: "俄罗斯帝国", es: "Imperio ruso" },
  "hist.OTT": { en: "Ottoman Empire", zh: "奥斯曼帝国", es: "Imperio otomano" },
  "hist.HAB": { en: "Habsburg Monarchy (Austria-Hungary)", zh: "哈布斯堡君主国（奥匈帝国）", es: "Monarquía Habsburgo (Austria-Hungría)" },
  "hist.QIN": { en: "Qing Empire", zh: "大清帝国", es: "Imperio Qing" },
  "hist.SUN": { en: "Soviet Union", zh: "苏联", es: "Unión Soviética" },
  "hist.YUG": { en: "Yugoslavia", zh: "南斯拉夫", es: "Yugoslavia" },
  "hist.SCG": { en: "Serbia and Montenegro", zh: "塞尔维亚和黑山", es: "Serbia y Montenegro" },
  "hist.CSK": { en: "Czechoslovakia", zh: "捷克斯洛伐克", es: "Checoslovaquia" },
  "hist.SDN": { en: "Sudan (before South Sudan)", zh: "苏丹（南苏丹独立前）", es: "Sudán (antes de Sudán del Sur)" },
  "hist.PAK": { en: "Pakistan (with East Pakistan)", zh: "巴基斯坦（含东巴基斯坦）", es: "Pakistán (con Pakistán Oriental)" },
  "hist.ETH": { en: "Ethiopia (with Eritrea)", zh: "埃塞俄比亚（含厄立特里亚）", es: "Etiopía (con Eritrea)" },
  "hist.total": { en: "All of it: {v}", zh: "总计：{v}", es: "En total: {v}" },
  "hist.part":  { en: "This part, {name}: {v}", zh: "这一部分，{name}：{v}", es: "Esta parte, {name}: {v}" },
  "hist.todayMostly": { en: "Today mostly: {name}", zh: "今天大部分属于：{name}", es: "Hoy es sobre todo: {name}" },
  "hist.occupied": { en: "Occupied in the war (1 July {year})", zh: "战时被占领（{year}年7月1日）", es: "Ocupado en la guerra (1 de julio de {year})" },
  "home.war": { en: "In wartime, land an army held on 1 July is painted as part of that army's country.",
                zh: "战争年代：7月1日被某国军队占领的土地，算作该国的一部分来上色。",
                es: "En tiempos de guerra, la tierra que un ejército ocupaba el 1 de julio se pinta como parte de su país." },
  "hist.occupiedShort": { en: "occupied", zh: "被占领", es: "ocupado" },
  "hist.more": { en: "and {n} more", zh: "还有{n}个", es: "y {n} más" },
  "hist.noData":{ en: "no data", zh: "无数据", es: "sin datos" },
  "home.history": {
    en: "Before 2020 the map shows the borders of the time (1750–1885: historical-basemaps by A. Ourednik, GPL-3.0; 1886–2019: CShapes 2.0, ETH Zurich, CC BY-NC-SA 4.0). Emissions only exist for today's countries, so old borders get an estimate, shared out by land area. Empires are painted as one.",
    zh: "2020 年之前，地图显示当时的边界（1750–1885：A. Ourednik 的 historical-basemaps，GPL-3.0；1886–2019：苏黎世联邦理工学院 CShapes 2.0，CC BY-NC-SA 4.0）。排放数据只有今天的国家才有，所以旧边界的数值按土地面积分摊估算。帝国合并显示为一个整体。",
    es: "Antes de 2020 el mapa muestra las fronteras de cada época (1750–1885: historical-basemaps de A. Ourednik, GPL-3.0; 1886–2019: CShapes 2.0, ETH Zúrich, CC BY-NC-SA 4.0). Solo hay datos de emisiones para los países actuales, así que las fronteras antiguas reciben una estimación repartida por superficie. Los imperios se pintan como uno solo.",
  },
  // Names of the time (ERA_NAMES in common.js)
  "era.qing":           { en: "Qing Empire", zh: "大清帝国", es: "Imperio Qing" },
  "era.roc":            { en: "Republic of China", zh: "中华民国", es: "República de China" },
  "era.prc":            { en: "People's Republic of China", zh: "中华人民共和国", es: "República Popular China" },
  "era.rocTaiwan":      { en: "Republic of China (Taiwan)", zh: "中华民国（台湾）", es: "República de China (Taiwán)" },
  "era.hre":            { en: "Holy Roman Empire", zh: "神圣罗马帝国", es: "Sacro Imperio Romano Germánico" },
  "era.prussia":        { en: "Kingdom of Prussia", zh: "普鲁士王国", es: "Reino de Prusia" },
  "era.germanEmpire":   { en: "German Empire", zh: "德意志帝国", es: "Imperio alemán" },
  "era.weimar":         { en: "Weimar Republic", zh: "魏玛共和国", es: "República de Weimar" },
  "era.nazi":           { en: "Nazi Germany", zh: "纳粹德国", es: "Alemania nazi" },
  "era.occWest":        { en: "Allied-occupied Germany (west)", zh: "盟军占领下的德国（西部）", es: "Alemania ocupada por los Aliados (oeste)" },
  "era.occEast":        { en: "Soviet-occupied Germany", zh: "苏联占领下的德国", es: "Alemania ocupada por los soviéticos" },
  "era.frg":            { en: "West Germany", zh: "西德", es: "Alemania Occidental" },
  "era.gdr":            { en: "East Germany", zh: "东德", es: "Alemania Oriental" },
  "era.germany":        { en: "Germany", zh: "德国", es: "Alemania" },
  "era.russianEmpire":  { en: "Russian Empire", zh: "俄罗斯帝国", es: "Imperio ruso" },
  "era.sovietRussia":   { en: "Soviet Russia", zh: "苏维埃俄国", es: "Rusia soviética" },
  "era.ussr":           { en: "Soviet Union", zh: "苏联", es: "Unión Soviética" },
  "era.russia":         { en: "Russia", zh: "俄罗斯", es: "Rusia" },
  "era.ottoman":        { en: "Ottoman Empire", zh: "奥斯曼帝国", es: "Imperio otomano" },
  "era.turkey":         { en: "Turkey", zh: "土耳其", es: "Turquía" },
  "era.austrianEmpire": { en: "Habsburg Monarchy", zh: "哈布斯堡君主国", es: "Monarquía Habsburgo" },
  "era.austriaHungary": { en: "Austria-Hungary", zh: "奥匈帝国", es: "Austria-Hungría" },
  "era.tokugawa":       { en: "Tokugawa shogunate", zh: "德川幕府", es: "Shogunato Tokugawa" },
  "era.japanEmpire":    { en: "Empire of Japan", zh: "大日本帝国", es: "Imperio del Japón" },
  "era.japan":          { en: "Japan", zh: "日本", es: "Japón" },
  "era.mughal":         { en: "Mughal Empire", zh: "莫卧儿帝国", es: "Imperio mogol" },
  "era.eic":            { en: "British East India Company", zh: "英国东印度公司", es: "Compañía Británica de las Indias Orientales" },
  "era.raj":            { en: "British India (the Raj)", zh: "英属印度", es: "India británica (el Raj)" },
  "era.persia":         { en: "Persia", zh: "波斯", es: "Persia" },
  "era.iran":           { en: "Iran", zh: "伊朗", es: "Irán" },
  "era.siam":           { en: "Siam", zh: "暹罗", es: "Siam" },
  "era.thailand":       { en: "Thailand", zh: "泰国", es: "Tailandia" },
  "era.joseon":         { en: "Joseon (Korea)", zh: "朝鲜王朝", es: "Joseon (Corea)" },
  "era.koreanEmpire":   { en: "Korean Empire", zh: "大韩帝国", es: "Imperio coreano" },
  "era.italyKingdom":   { en: "Kingdom of Italy", zh: "意大利王国", es: "Reino de Italia" },
  "era.italy":          { en: "Italy", zh: "意大利", es: "Italia" },
  "era.usa":            { en: "United States", zh: "美国", es: "Estados Unidos" },
  "era.thirteen":       { en: "Thirteen Colonies", zh: "北美十三殖民地", es: "Trece Colonias" },
  "era.yugoslavia":     { en: "Yugoslavia", zh: "南斯拉夫", es: "Yugoslavia" },
  "era.serbiaMontenegro": { en: "Serbia and Montenegro", zh: "塞尔维亚和黑山", es: "Serbia y Montenegro" },
  "era.czechoslovakia": { en: "Czechoslovakia", zh: "捷克斯洛伐克", es: "Checoslovaquia" },

  // ---------- Home: time slider ----------
  "home.play":      { en: "Play", zh: "播放", es: "Reproducir" },
  "home.pause":     { en: "Pause", zh: "暂停", es: "Pausa" },
  "home.forecastTag": { en: "forecast", zh: "预测", es: "pronóstico" },
  "home.slider":    { en: "Drag the slider to travel through time. Years after {year} are forecasts.", zh: "拖动滑块穿越时间。{year} 年之后的年份为预测值。", es: "Arrastra el control para viajar en el tiempo. Los años después de {year} son pronósticos." },
  "home.yearLabel": { en: "Year", zh: "年份", es: "Año" },

  // ---------- Country page: share and compare ----------
  "share.copy":     { en: "Copy link to this scenario", zh: "复制此情景的链接", es: "Copiar enlace a este escenario" },
  "share.copied":   { en: "Link copied! Paste it anywhere.", zh: "链接已复制！可以粘贴到任何地方。", es: "¡Enlace copiado! Pégalo donde quieras." },
  "share.hint":     { en: "The link opens this page with your sliders set the same way.", zh: "打开链接时，滑块会恢复为你现在的设置。", es: "El enlace abre esta página con los controles en la misma posición." },
  "country.compare":{ en: "Compare with other countries →", zh: "与其他国家对比 →", es: "Comparar con otros países →" },

  // ---------- Compare ----------
  "cmp.subtitle":   { en: "Put up to {n} countries side by side: their history and forecast to {year}.", zh: "最多并排比较 {n} 个国家：它们的历史与到 {year} 年的预测。", es: "Pon hasta {n} países lado a lado: su historia y su pronóstico hasta {year}." },
  "cmp.add":        { en: "Add a country…", zh: "添加国家…", es: "Añadir un país…" },
  "cmp.max":        { en: "That's the maximum of {n}. Remove one to add another.", zh: "最多 {n} 个。请先移除一个再添加。", es: "Ese es el máximo de {n}. Quita uno para añadir otro." },
  "cmp.empty":      { en: "Add a country to start.", zh: "添加一个国家以开始。", es: "Añade un país para empezar." },
  "cmp.remove":     { en: "Remove", zh: "移除", es: "Quitar" },
  "cmp.abs":        { en: "Million tonnes", zh: "百万吨", es: "Millones de toneladas" },
  "cmp.index":      { en: "Change since {year}", zh: "自 {year} 年以来的变化", es: "Cambio desde {year}" },
  "cmp.indexAxis":  { en: "{year} = 100", zh: "{year} 年 = 100", es: "{year} = 100" },
  "cmp.change":     { en: "Change by {year}", zh: "到 {year} 年的变化", es: "Cambio hasta {year}" },
  "cmp.show":       { en: "Show", zh: "显示", es: "Mostrar" },
  "cmp.actual":     { en: "Amounts", zh: "数值", es: "Cantidades" },
  "cmp.zoomHint":   { en: "Drag across the chart to zoom in; double-click to zoom out.", zh: "在图表上拖动可放大，双击可还原。", es: "Arrastra sobre el gráfico para acercar; doble clic para alejar." },
  // ----- Home: why emissions looked like this in each period -----
  "why.head": { en: "Why {year} looks like this", zh: "为什么 {year} 年是这样", es: "Por qué {year} se ve así" },
  "why.world": { en: "World in {year}: {v} Gt CO₂{change}. Biggest: {top}.", zh: "{year} 年全球：{v} 十亿吨 CO₂{change}。最大排放国：{top}。", es: "Mundo en {year}: {v} Gt de CO₂{change}. Los mayores: {top}." },
  "why.change": { en: " ({sign}{p}% in 10 years)", zh: "（10 年内 {sign}{p}%）", es: " ({sign}{p}% en 10 años)" },
  "why.industrial.t": { en: "1750–1829 · The Industrial Revolution begins", zh: "1750–1829 · 工业革命开始", es: "1750–1829 · Comienza la Revolución Industrial" },
  "why.industrial.x": { en: "Steam engines, ironworks and textile mills in Britain run on coal, and Britain burns far more of it than anyone else. Emissions are tiny by today's standards: the rest of the world still runs on wood, water and muscle, which don't count as fossil CO₂.", zh: "英国的蒸汽机、炼铁厂和纺织厂都靠煤运转，英国烧的煤远远多于其他国家。按今天的标准，排放量非常小：世界其他地方仍靠木柴、水力和人力畜力，这些不算化石燃料 CO₂。", es: "Las máquinas de vapor, las fundiciones y las fábricas textiles de Gran Bretaña funcionan con carbón, y Gran Bretaña quema mucho más que nadie. Las emisiones son mínimas comparadas con hoy: el resto del mundo aún funciona con leña, agua y músculo, que no cuentan como CO₂ fósil." },
  "why.steam.t": { en: "1830–1869 · Steam and railways", zh: "1830–1869 · 蒸汽与铁路", es: "1830–1869 · Vapor y ferrocarriles" },
  "why.steam.x": { en: "Railways and steamships spread coal power from Britain to Belgium, France, Germany and the United States. Factories move next to coalfields, and cities grow around them.", zh: "铁路和蒸汽船把煤炭动力从英国带到比利时、法国、德国和美国。工厂搬到煤田旁边，城市围绕它们发展起来。", es: "Los ferrocarriles y los barcos de vapor llevan la energía del carbón de Gran Bretaña a Bélgica, Francia, Alemania y Estados Unidos. Las fábricas se instalan junto a las minas de carbón y las ciudades crecen a su alrededor." },
  "why.second.t": { en: "1870–1913 · Steel, electricity and chemicals", zh: "1870–1913 · 钢铁、电力和化工", es: "1870–1913 · Acero, electricidad y química" },
  "why.second.x": { en: "The Second Industrial Revolution. The United States overtakes Britain as the biggest emitter in 1888, and Germany grows fast. Oil has been pumped since 1859, but coal still supplies most of the energy.", zh: "第二次工业革命。美国在 1888 年超过英国成为最大排放国，德国也迅速增长。石油自 1859 年开始开采，但大部分能源仍来自煤炭。", es: "La Segunda Revolución Industrial. Estados Unidos supera a Gran Bretaña como mayor emisor en 1888 y Alemania crece rápido. El petróleo se extrae desde 1859, pero el carbón sigue dando la mayor parte de la energía." },
  "why.ww1.t": { en: "1914–1918 · The First World War", zh: "1914–1918 · 第一次世界大战", es: "1914–1918 · La Primera Guerra Mundial" },
  "why.ww1.x": { en: "Factories burn coal for weapons and ships, but fighting, blockades and shortages disrupt industry across Europe. World emissions stop growing.", zh: "工厂烧煤生产武器和舰船，但战斗、封锁和物资短缺打乱了整个欧洲的工业。全球排放停止增长。", es: "Las fábricas queman carbón para armas y barcos, pero los combates, los bloqueos y la escasez desorganizan la industria en toda Europa. Las emisiones mundiales dejan de crecer." },
  "why.twenties.t": { en: "1919–1929 · Cars and power grids", zh: "1919–1929 · 汽车与电网", es: "1919–1929 · Coches y redes eléctricas" },
  "why.twenties.x": { en: "After the war, cars, electricity and factories spread, above all in the United States, where mass-produced cars and power stations push emissions to new highs.", zh: "战后，汽车、电力和工厂迅速普及，尤其是在美国，大规模生产的汽车和发电厂把排放推向新高。", es: "Tras la guerra se extienden los coches, la electricidad y las fábricas, sobre todo en Estados Unidos, donde los coches fabricados en serie y las centrales eléctricas llevan las emisiones a nuevos máximos." },
  "why.depression.t": { en: "1930–1938 · The Great Depression", zh: "1930–1938 · 大萧条", es: "1930–1938 · La Gran Depresión" },
  "why.depression.x": { en: "After the 1929 stock market crash, factories close and trade collapses: world emissions fall by about a quarter by 1932. They recover slowly as economies restart and countries rearm.", zh: "1929 年股市崩盘后，工厂倒闭，贸易崩溃：到 1932 年全球排放下降约四分之一。随着经济重启和各国重整军备，排放慢慢回升。", es: "Tras el crac bursátil de 1929, las fábricas cierran y el comercio se hunde: en 1932 las emisiones mundiales han caído casi una cuarta parte. Se recuperan poco a poco cuando las economías se reactivan y los países se rearman." },
  "why.ww2.t": { en: "1939–1945 · The Second World War", zh: "1939–1945 · 第二次世界大战", es: "1939–1945 · La Segunda Guerra Mundial" },
  "why.ww2.x": { en: "War production drives the United States' emissions to records, while bombing and occupation wreck industry in Europe and Japan. In 1945 world emissions drop by about a sixth.", zh: "战时生产使美国的排放创下纪录，而轰炸和占领摧毁了欧洲和日本的工业。1945 年全球排放下降约六分之一。", es: "La producción de guerra lleva las emisiones de Estados Unidos a récords, mientras los bombardeos y la ocupación destruyen la industria de Europa y Japón. En 1945 las emisiones mundiales caen alrededor de una sexta parte." },
  "why.boom.t": { en: "1946–1973 · The postwar boom", zh: "1946–1973 · 战后繁荣", es: "1946–1973 · El auge de la posguerra" },
  "why.boom.x": { en: "Cheap oil fuels cars, planes, plastics and power stations. Europe and Japan rebuild and the Soviet Union industrialises. World emissions nearly quadruple in under 30 years.", zh: "廉价石油推动了汽车、飞机、塑料和发电厂的发展。欧洲和日本重建，苏联推进工业化。不到 30 年，全球排放增长近四倍。", es: "El petróleo barato alimenta coches, aviones, plásticos y centrales eléctricas. Europa y Japón se reconstruyen y la Unión Soviética se industrializa. Las emisiones mundiales casi se cuadruplican en menos de 30 años." },
  "why.oil.t": { en: "1974–1982 · The oil shocks", zh: "1974–1982 · 石油危机", es: "1974–1982 · Las crisis del petróleo" },
  "why.oil.x": { en: "The oil crises of 1973 and 1979 make oil expensive. Countries save energy, build nuclear power and burn more coal in power stations. Emissions stop climbing for a few years and dip in the early-1980s recession.", zh: "1973 年和 1979 年的石油危机使石油变得昂贵。各国开始节能、建设核电，并在发电厂烧更多煤。排放几年内停止上升，并在 80 年代初的经济衰退中下降。", es: "Las crisis del petróleo de 1973 y 1979 encarecen el petróleo. Los países ahorran energía, construyen centrales nucleares y queman más carbón en las centrales eléctricas. Las emisiones dejan de subir unos años y bajan en la recesión de principios de los 80." },
  "why.coldwar.t": { en: "1983–1991 · Growth returns", zh: "1983–1991 · 增长恢复", es: "1983–1991 · Vuelve el crecimiento" },
  "why.coldwar.x": { en: "Emissions climb again. Heavy industry in the Soviet bloc burns coal very wastefully, and China and India begin to industrialise.", zh: "排放再次上升。苏联集团的重工业烧煤效率极低，中国和印度开始工业化。", es: "Las emisiones vuelven a subir. La industria pesada del bloque soviético quema carbón de forma muy poco eficiente, y China e India empiezan a industrializarse." },
  "why.ussr.t": { en: "1992–1999 · After the Soviet Union", zh: "1992–1999 · 苏联解体之后", es: "1992–1999 · Tras la Unión Soviética" },
  "why.ussr.x": { en: "The Soviet Union breaks up at the end of 1991. Factories in Russia, Ukraine and Eastern Europe close, and their emissions fall by 40–50%. That keeps world growth slow through the 1990s.", zh: "苏联在 1991 年底解体。俄罗斯、乌克兰和东欧的工厂关闭，排放下降 40–50%。这使整个 90 年代全球排放增长缓慢。", es: "La Unión Soviética se disuelve a finales de 1991. Cierran fábricas en Rusia, Ucrania y Europa del Este, y sus emisiones caen un 40–50 %. Eso mantiene lento el crecimiento mundial durante los años 90." },
  "why.china.t": { en: "2000–2013 · China becomes the world's factory", zh: "2000–2013 · 中国成为世界工厂", es: "2000–2013 · China se convierte en la fábrica del mundo" },
  "why.china.x": { en: "China joins the World Trade Organization in 2001 and builds factories and power stations that run mostly on coal. It passes the United States as the biggest emitter in 2006. World emissions grow by almost 40% in 13 years, with only a small dip in the 2009 financial crisis.", zh: "中国在 2001 年加入世界贸易组织，建设了大量主要靠煤运转的工厂和发电厂。2006 年中国超过美国成为最大排放国。13 年间全球排放增长近 40%，只在 2009 年金融危机时略有下降。", es: "China entra en la Organización Mundial del Comercio en 2001 y construye fábricas y centrales que funcionan sobre todo con carbón. En 2006 supera a Estados Unidos como mayor emisor. Las emisiones mundiales crecen casi un 40 % en 13 años, con solo una pequeña caída en la crisis financiera de 2009." },
  "why.plateau.t": { en: "2014–2019 · Growth slows", zh: "2014–2019 · 增长放缓", es: "2014–2019 · El crecimiento se frena" },
  "why.plateau.x": { en: "Coal use falls in the United States and Europe as gas, wind and solar take over, and China's emissions level off for a few years before rising again.", zh: "随着天然气、风能和太阳能取而代之，美国和欧洲的用煤量下降；中国的排放持平了几年，之后又开始上升。", es: "El uso de carbón cae en Estados Unidos y Europa a medida que el gas, la eólica y la solar lo sustituyen, y las emisiones de China se estancan unos años antes de volver a subir." },
  "why.covid.t": { en: "2020 · COVID-19", zh: "2020 · 新冠疫情", es: "2020 · COVID-19" },
  "why.covid.x": { en: "Lockdowns ground planes and empty the roads. World emissions fall by more than 4%, the biggest drop since the Second World War.", zh: "封锁使飞机停飞、道路空荡。全球排放下降超过 4%，是第二次世界大战以来最大的降幅。", es: "Los confinamientos dejan los aviones en tierra y las carreteras vacías. Las emisiones mundiales caen más de un 4 %, la mayor bajada desde la Segunda Guerra Mundial." },
  "why.rebound.t": { en: "2021–2025 · Back to records", zh: "2021–2025 · 重回纪录", es: "2021–2025 · De vuelta a los récords" },
  "why.rebound.x": { en: "Emissions bounce back to new highs. China and India keep growing, while the United States and Europe slowly fall.", zh: "排放反弹至新高。中国和印度继续增长，而美国和欧洲缓慢下降。", es: "Las emisiones vuelven a máximos. China e India siguen creciendo, mientras Estados Unidos y Europa bajan lentamente." },
  "why.forecast.t": { en: "2026–2035 · Our forecast", zh: "2026–2035 · 我们的预测", es: "2026–2035 · Nuestra previsión" },
  "why.forecast.x": { en: "These years are a forecast, not data: each country's recent trend, carried forward. The Accuracy page shows how far off it tends to be.", zh: "这些年份是预测，不是数据：把每个国家近年的趋势延续下去。准确度页面展示了它通常的误差。", es: "Estos años son una previsión, no datos: la tendencia reciente de cada país, prolongada. La página de Precisión muestra cuánto suele equivocarse." },
  "cmp.years":      { en: "Years from", zh: "起始年份", es: "Años desde" },
  "cmp.forecast":   { en: "Forecast", zh: "预测", es: "Previsión" },
  "cmp.from":       { en: "From {year}", zh: "{year} 年起", es: "Desde {year}" },
  "cmp.ppNote":     { en: "Per person forecasts keep the {year} population, as there is no population forecast here.", zh: "人均预测沿用 {year} 年的人口，因为这里没有人口预测。", es: "Los pronósticos por persona mantienen la población de {year}, porque aquí no hay pronóstico de población." },
  "cmp.sectorNote": { en: "Sectors are forecast one by one, so their sum can differ a little from the total forecast.", zh: "各行业分别预测，因此加总可能与总量预测略有不同。", es: "Los sectores se pronostican uno a uno, así que su suma puede diferir un poco del pronóstico total." },
  "cmp.caption":    { en: "Solid line: history. Dashed line: forecast. The link in your address bar keeps your choice of countries, so you can share it.", zh: "实线：历史。虚线：预测。地址栏中的链接会保存你选择的国家，可以直接分享。", es: "Línea continua: historia. Línea discontinua: pronóstico. El enlace de la barra de direcciones guarda tu selección de países, así que puedes compartirlo." },

  // ---------- Footprint calculator ----------
  "fp.subtitle":    { en: "Answer a few questions to estimate your yearly carbon footprint, and see how it compares.", zh: "回答几个问题，估算你每年的碳足迹，并看看它与他人相比如何。", es: "Responde unas preguntas para estimar tu huella de carbono anual y ver cómo se compara." },
  "fp.travel":      { en: "Getting around", zh: "出行", es: "Desplazamientos" },
  "fp.carKm":       { en: "Kilometres by car per week", zh: "每周开车公里数", es: "Kilómetros en coche por semana" },
  "fp.carType":     { en: "Car type", zh: "汽车类型", es: "Tipo de coche" },
  "fp.car.petrol":  { en: "Petrol", zh: "汽油", es: "Gasolina" },
  "fp.car.diesel":  { en: "Diesel", zh: "柴油", es: "Diésel" },
  "fp.car.hybrid":  { en: "Hybrid", zh: "混合动力", es: "Híbrido" },
  "fp.car.electric":{ en: "Electric", zh: "电动", es: "Eléctrico" },
  "fp.transitKm":   { en: "Kilometres by bus or train per week", zh: "每周乘公交或火车公里数", es: "Kilómetros en autobús o tren por semana" },
  "fp.flights":     { en: "Flights", zh: "航班", es: "Vuelos" },
  "fp.short":       { en: "Short return flights a year (under 3 hours each way)", zh: "每年短途往返航班次数（单程不到 3 小时）", es: "Vuelos cortos de ida y vuelta al año (menos de 3 horas por trayecto)" },
  "fp.long":        { en: "Long return flights a year (over 3 hours each way)", zh: "每年长途往返航班次数（单程超过 3 小时）", es: "Vuelos largos de ida y vuelta al año (más de 3 horas por trayecto)" },
  "fp.home":        { en: "Home", zh: "家庭", es: "Hogar" },
  "fp.kwh":         { en: "Electricity per month (kWh)", zh: "每月用电量（千瓦时）", es: "Electricidad al mes (kWh)" },
  "fp.kwhHint":     { en: "It's on your bill. A typical home uses 200–900.", zh: "电费单上有这个数字。一般家庭为 200–900。", es: "Aparece en tu factura. Un hogar típico usa 200–900." },
  "fp.heat":        { en: "Heating", zh: "取暖", es: "Calefacción" },
  "fp.heat.none":   { en: "None, or electric (already counted above)", zh: "无，或电取暖（已计入用电）", es: "Ninguna, o eléctrica (ya contada arriba)" },
  "fp.heat.gas":    { en: "Gas", zh: "天然气", es: "Gas" },
  "fp.heat.oil":    { en: "Heating oil", zh: "取暖油", es: "Gasóleo" },
  "fp.size":        { en: "Home size", zh: "住房大小", es: "Tamaño de la vivienda" },
  "fp.size.small":  { en: "Small flat", zh: "小公寓", es: "Piso pequeño" },
  "fp.size.medium": { en: "Medium home", zh: "中等住房", es: "Vivienda mediana" },
  "fp.size.large":  { en: "Large house", zh: "大房子", es: "Casa grande" },
  "fp.people":      { en: "People living there", zh: "居住人数", es: "Personas que viven allí" },
  "fp.food":        { en: "Food", zh: "饮食", es: "Alimentación" },
  "fp.diet":        { en: "Diet", zh: "饮食习惯", es: "Dieta" },
  "fp.diet.heavy":  { en: "Lots of meat", zh: "大量吃肉", es: "Mucha carne" },
  "fp.diet.medium": { en: "Some meat", zh: "适量吃肉", es: "Algo de carne" },
  "fp.diet.low":    { en: "A little meat", zh: "少量吃肉", es: "Poca carne" },
  "fp.diet.veg":    { en: "Vegetarian", zh: "素食（含蛋奶）", es: "Vegetariana" },
  "fp.diet.vegan":  { en: "Vegan", zh: "纯素", es: "Vegana" },
  "fp.stuff":       { en: "Shopping", zh: "购物", es: "Compras" },
  "fp.shop":        { en: "How much new stuff do you buy?", zh: "你买多少新东西？", es: "¿Cuántas cosas nuevas compras?" },
  "fp.shop.low":    { en: "Not much", zh: "不多", es: "Pocas" },
  "fp.shop.avg":    { en: "About average", zh: "一般", es: "Lo normal" },
  "fp.shop.high":   { en: "A lot", zh: "很多", es: "Muchas" },
  "fp.country":     { en: "Compare with", zh: "比较对象", es: "Comparar con" },
  "fp.result":      { en: "Your footprint", zh: "你的碳足迹", es: "Tu huella" },
  "fp.perYear":     { en: "tonnes a year", zh: "吨/年", es: "toneladas al año" },
  "fp.you":         { en: "You", zh: "你", es: "Tú" },
  "fp.countryAvg":  { en: "{country} average", zh: "{country}平均", es: "Promedio de {country}" },
  "fp.worldAvg":    { en: "World average", zh: "世界平均", es: "Promedio mundial" },
  "fp.target":      { en: "1.5 °C target for 2030", zh: "2030 年 1.5 °C 目标", es: "Meta de 1,5 °C para 2030" },
  "fp.cat.car":     { en: "Car", zh: "汽车", es: "Coche" },
  "fp.cat.transit": { en: "Bus & train", zh: "公交和火车", es: "Autobús y tren" },
  "fp.cat.flights": { en: "Flights", zh: "航班", es: "Vuelos" },
  "fp.cat.home":    { en: "Home energy", zh: "家庭能源", es: "Energía del hogar" },
  "fp.cat.food":    { en: "Food", zh: "饮食", es: "Alimentación" },
  "fp.cat.stuff":   { en: "Shopping", zh: "购物", es: "Compras" },
  "fp.tip.car":     { en: "<b>Driving is your biggest source.</b> Walking, cycling, public transport or an electric car would cut it the most.", zh: "<b>开车是你最大的排放来源。</b>步行、骑车、公共交通或电动车减排效果最好。", es: "<b>Conducir es tu mayor fuente.</b> Caminar, ir en bici, el transporte público o un coche eléctrico la reducirían más." },
  "fp.tip.transit": { en: "<b>Bus and train are your biggest source.</b> That's already a low-carbon way to travel. Nice!", zh: "<b>公交和火车是你最大的排放来源。</b>这已经是低碳的出行方式了，很棒！", es: "<b>El autobús y el tren son tu mayor fuente.</b> Ya es una forma de viajar con poco carbono. ¡Bien!" },
  "fp.tip.flights": { en: "<b>Flying is your biggest source.</b> Skipping one long return flight saves about 1.8 tonnes.", zh: "<b>乘飞机是你最大的排放来源。</b>少坐一次长途往返航班约可减少 1.8 吨。", es: "<b>Volar es tu mayor fuente.</b> Evitar un vuelo largo de ida y vuelta ahorra unas 1,8 toneladas." },
  "fp.tip.home":    { en: "<b>Home energy is your biggest source.</b> Insulation, a heat pump or a green electricity plan would help the most.", zh: "<b>家庭能源是你最大的排放来源。</b>做好保温、使用热泵或选择绿色电力最有帮助。", es: "<b>La energía del hogar es tu mayor fuente.</b> Aislar, una bomba de calor o una tarifa de electricidad verde ayudarían más." },
  "fp.tip.food":    { en: "<b>Food is your biggest source.</b> Eating less red meat is the quickest way to shrink it.", zh: "<b>饮食是你最大的排放来源。</b>少吃红肉是最快的减排方法。", es: "<b>La alimentación es tu mayor fuente.</b> Comer menos carne roja es la forma más rápida de reducirla." },
  "fp.tip.stuff":   { en: "<b>Shopping is your biggest source.</b> Buying less, buying second-hand and repairing things help the most.", zh: "<b>购物是你最大的排放来源。</b>少买、买二手和修理旧物最有帮助。", es: "<b>Las compras son tu mayor fuente.</b> Comprar menos, de segunda mano y reparar las cosas es lo que más ayuda." },
  "fp.note": {
    en: "Rough estimates from average emission factors (UK government 2023 factors for travel and fuel; Scarborough et al. 2014 for diets; world-average electricity). Your footprint includes food and the things you buy, but the country figures on this site only count fossil CO₂ burned inside each country, so treat the comparison as a guide, not an exact match.",
    zh: "根据平均排放系数粗略估算（出行和燃料采用英国政府 2023 年系数；饮食采用 Scarborough 等人 2014 年的研究；电力采用世界平均值）。你的足迹包含饮食和所购物品，而本站的国家数据只计算在该国境内燃烧的化石燃料 CO₂，因此比较仅供参考，并非完全对等。",
    es: "Estimaciones aproximadas con factores de emisión medios (factores del gobierno británico de 2023 para transporte y combustibles; Scarborough et al. 2014 para dietas; electricidad media mundial). Tu huella incluye la comida y lo que compras, pero las cifras de países de este sitio solo cuentan el CO₂ fósil quemado dentro de cada país, así que la comparación es orientativa, no exacta.",
  },

  // ---------- Accuracy ----------
  "acc.subtitle": {
    en: "Before trusting a forecast, test it on the past. We pretended it was {from}–{to}, hid everything that came after, forecast, then checked against what really happened.",
    zh: "在相信预测之前，先用过去检验它。我们假装现在是 {from}–{to} 年，隐藏之后的所有数据进行预测，再与实际发生的情况对比。",
    es: "Antes de fiarse de un pronóstico, hay que probarlo con el pasado. Fingimos que estábamos en {from}–{to}, ocultamos todo lo que vino después, pronosticamos y comparamos con lo que pasó de verdad.",
  },
  "acc.m5":        { en: "Typical error, 5 years ahead", zh: "5 年后的典型误差", es: "Error típico a 5 años" },
  "acc.m10":       { en: "Typical error, {h} years ahead", zh: "{h} 年后的典型误差", es: "Error típico a {h} años" },
  "acc.wins":      { en: "Beats a straight line (5 years ahead)", zh: "优于直线外推的比例（5 年后）", es: "Supera a la línea recta (a 5 años)" },
  "acc.inside":    { en: "Real value inside the “80%” range (5 years ahead)", zh: "实际值落在“80%”范围内的比例（5 年后）", es: "Valor real dentro del rango «80 %» (a 5 años)" },
  "acc.errTitle":  { en: "Typical error by how far ahead we forecast", zh: "按预测年数划分的典型误差", es: "Error típico según cuántos años adelante se pronostica" },
  "acc.errText": {
    en: "Lower is better. Our forecast is the blend from final_project.py. A <b>straight line</b> through the last 10 years and <b>no change</b> (“next year = this year”) are the simple rules any forecast should beat.",
    zh: "越低越好。“我们的预测”是 final_project.py 中的混合模型。<b>直线外推</b>（过去 10 年的直线）和<b>不变</b>（“明年 = 今年”）是任何预测都应该超越的简单规则。",
    es: "Más bajo es mejor. Nuestro pronóstico es la mezcla de final_project.py. Una <b>línea recta</b> por los últimos 10 años y <b>sin cambios</b> («el año que viene = este año») son las reglas sencillas que cualquier pronóstico debería superar.",
  },
  "acc.ours":      { en: "Our forecast", zh: "我们的预测", es: "Nuestro pronóstico" },
  "acc.line":      { en: "Straight line", zh: "直线外推", es: "Línea recta" },
  "acc.same":      { en: "No change", zh: "不变", es: "Sin cambios" },
  "acc.axisH":     { en: "Years ahead", zh: "预测年数", es: "Años de antelación" },
  "acc.axisErr":   { en: "Median error (%)", zh: "误差中位数（%）", es: "Error mediano (%)" },
  "acc.lesson": {
    en: "<b>What this shows:</b> our forecast wins from about {h} years ahead. For next year, “no change” is hard to beat, because emissions rarely move much in one year.",
    zh: "<b>结论：</b>从大约 {h} 年后开始，我们的预测胜出。对于明年，“不变”很难被超越，因为排放量一年内很少有大幅变化。",
    es: "<b>Lo que muestra:</b> nuestro pronóstico gana a partir de unos {h} años. Para el año que viene, «sin cambios» es difícil de superar, porque las emisiones rara vez cambian mucho en un año.",
  },
  "acc.rangeOk": {
    en: "If it is, about 80% of real values land inside it. In the test, {pct} did 5 years ahead. The model's own range was far too narrow (it caught only about 37%), because real emissions jump around more than the model expects: recessions, COVID-19, new policies. So we widen it, more for years further ahead, and tuned how much on 2008–2015.",
    zh: "如果可靠，大约 80% 的实际值会落在范围内。测试中，5 年后有 {pct} 落在其中。模型自带的范围原本太窄（只包含约 37%），因为实际排放的波动（经济衰退、新冠疫情、新政策）比模型预期的更大。所以我们把范围放宽，越远的年份放得越宽，放宽的程度是用 2008–2015 年的数据调出来的。",
    es: "Si lo es, cerca del 80 % de los valores reales caen dentro. En la prueba, a 5 años lo hizo el {pct}. El rango propio del modelo era demasiado estrecho (solo acertaba cerca del 37 %), porque las emisiones reales varían más de lo que espera el modelo: recesiones, COVID-19, nuevas políticas. Por eso lo ampliamos, más cuanto más lejos está el año, y ajustamos cuánto con los datos de 2008–2015.",
  },
  "acc.rangeTitle":{ en: "Is the “80%” range honest?", zh: "“80%”范围可靠吗？", es: "¿Es honesto el rango «80 %»?" },
  "acc.rangeText": {
    en: "If it were, about 80% of real values would land inside it. In the test, only {pct} did 5 years ahead. The range is too narrow: real emissions jump around more (recessions, COVID-19, new policies) than the model expects. Treat it as the least the future could vary, not a guarantee.",
    zh: "如果可靠，大约 80% 的实际值应落在范围内。但在测试中，5 年后只有 {pct} 落在其中。这个范围太窄了：实际排放的波动（经济衰退、新冠疫情、新政策）比模型预期的更大。请把它看作未来波动的下限，而不是保证。",
    es: "Si lo fuera, cerca del 80 % de los valores reales caerían dentro. En la prueba, a 5 años solo lo hizo el {pct}. El rango es demasiado estrecho: las emisiones reales varían más (recesiones, COVID-19, nuevas políticas) de lo que espera el modelo. Tómalo como lo mínimo que podría variar el futuro, no como una garantía.",
  },
  "acc.insideAxis":{ en: "% of real values inside the range", zh: "落在范围内的实际值（%）", es: "% de valores reales dentro del rango" },
  "acc.goal":      { en: "Goal: 80%", zh: "目标：80%", es: "Meta: 80 %" },
  "acc.exTitle":   { en: "Try it: what we'd have said in {year}", zh: "试试看：如果在 {year} 年预测会怎样", es: "Pruébalo: lo que habríamos dicho en {year}" },
  "acc.actual":    { en: "What really happened", zh: "实际情况", es: "Lo que pasó de verdad" },
  "acc.predicted": { en: "Forecast made in {year}", zh: "{year} 年做出的预测", es: "Pronóstico hecho en {year}" },
  "acc.exError":   { en: "Average error for {country}, 5 years ahead: <b>{err}</b>", zh: "{country} 5 年后的平均误差：<b>{err}</b>", es: "Error medio para {country}, a 5 años: <b>{err}</b>" },
  "acc.tableTitle":{ en: "Easiest and hardest to forecast", zh: "最容易和最难预测的国家", es: "Los más fáciles y los más difíciles de pronosticar" },
  "acc.easiest":   { en: "Easiest", zh: "最容易", es: "Más fáciles" },
  "acc.hardest":   { en: "Hardest", zh: "最难", es: "Más difíciles" },
  "acc.errCol":    { en: "Error, 5 years ahead", zh: "5 年后误差", es: "Error a 5 años" },
  "acc.caption": {
    en: "Method: build_accuracy.py runs the same forecast() the site uses (from final_project.py), with forecasts made in each year from {from} to {to}, for the {n} countries emitting over {mt} Mt. Error = median of |forecast − actual| ÷ actual.",
    zh: "方法：build_accuracy.py 运行本站使用的同一个 forecast()（来自 final_project.py），在 {from} 到 {to} 年的每一年分别做预测，覆盖排放超过 {mt} 百万吨的 {n} 个国家。误差 = |预测 − 实际| ÷ 实际 的中位数。",
    es: "Método: build_accuracy.py ejecuta el mismo forecast() que usa el sitio (de final_project.py), con pronósticos hechos en cada año de {from} a {to}, para los {n} países que emiten más de {mt} Mt. Error = mediana de |pronóstico − real| ÷ real.",
  },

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
