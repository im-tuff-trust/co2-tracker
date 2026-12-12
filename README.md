# Our Carbon Footprint

An interactive website about the world's CO₂ emissions: a clickable 2D map and 3D satellite
globe with a time slider, a 10-year forecast for every country, "What if?" scenarios by
emission source (shareable as a link), a leaderboard, country comparisons, a personal
footprint calculator, a forecast accuracy report, articles and a community forum. In English,
Chinese and Spanish, with a dark mode.

Live at **https://ourcarbonfootprint.vercel.app**

## How it fits together

```
final_project.py     the forecasting model (the original Colab project)
build_forecasts.py   runs it for every country  -> data/summary.json, data/country/*.json, data/latest.csv,
                                                    data/years/*.csv (every year, for the leaderboard)
build_accuracy.py    tests it on the past        -> data/accuracy.json
prepare_map_data.py  country outlines and dots   -> data/countries.geojson, data/small_countries.json
prepare_history.py   borders of each year, 1750-2019, plus the war zones in wars.py
                     -> data/history/<era>.json, one file per era (run once)

index.html           home: 2D map / 3D globe, time slider
country.html         one country: forecast + What if?   (country.html?iso=USA&coal=-25)
leaderboard.html     top emitters, total or per person, by sector
compare.html         up to 4 countries side by side      (compare.html?c=CHN,USA)
footprint.html       personal carbon footprint calculator
accuracy.html        how well the forecast did on the past
articles.html        articles from articles/*.md
community.html       forum, served by api/forum.js
web/                 shared CSS and JavaScript (i18n.js holds every translation)
```

The Python scripts run **on your computer**, once, to make the data files. The website only
reads those files, so Vercel hosts it as plain HTML/JavaScript, plus one small server
function (`api/forum.js`) for the forum.

## Update the data

This happens **by itself every Monday**: `.github/workflows/update-data.yml` runs the three
scripts on GitHub and pushes the new data, and Vercel redeploys. To run it now: GitHub →
Actions → *Update data weekly* → *Run workflow*. Or on your own computer:

```bash
pip install -r requirements.txt
python build_forecasts.py      # about 40 seconds
python build_accuracy.py       # about 30 seconds
python prepare_map_data.py
```

Then commit and push: Vercel redeploys automatically.

## Run it locally

```bash
node dev-server.js             # then open http://localhost:3000
```

## Historical borders

Before 2020 the map shows the borders of the time, with empires painted as one.

- 1750-1885: [historical-basemaps](https://github.com/aourednik/historical-basemaps) by
  A. Ourednik, licence **GPL-3.0**
- 1886-2019: [CShapes 2.0](https://icr.ethz.ch/data/cshapes/), ETH Zurich, licence
  **CC BY-NC-SA 4.0** (non-commercial use only, and shared under the same licence)

So `data/history/` is under those licences, not the site's own terms. Emissions only
exist for today's countries, so an old border's value is an estimate shared out by land area.
Which empire ruled what is in `HISTORICAL` in `web/common.js`; the names of each era (Qing
Empire, Weimar Republic, ...) are in `ERA_NAMES` there, with translations in `web/i18n.js`.

Wartime occupations (the two world wars: occupied France and Poland, the Eastern Front, Japan in
China and Southeast Asia) are drawn by hand in `wars.py`, as rough outlines on 1 July of each
year. `prepare_history.py` cuts them out of the borders of the time, and the map paints each
occupied piece with its occupier. To add or fix a front line, edit `wars.py` and run
`python prepare_history.py` again.

## Translations

All the site's text is in `web/i18n.js`, one line per phrase with `en`, `zh` and `es`.
Change the words there. Articles are translated as separate files in `articles/zh/` and
`articles/es/`.

## Add an article

Create `articles/06-your-title.md` with `# Title` on the first line and `> one-line summary`
on the second, then add `"06-your-title"` to `articles/index.json`.

## The forum's database

Posts are stored in Upstash Redis. In the Vercel dashboard: **Storage → Create Database →
Upstash (Redis) → connect it to this project**, then redeploy. Until then the Community page
says the forum isn't connected.

## Moderating the forum

In the Vercel dashboard: **Settings → Environment Variables → add `FORUM_ADMIN_PASSWORD`**
with a password only you know, then redeploy. On the Community page, click **Moderator** at the
bottom, enter the password, and Delete buttons appear on every post and reply. The password is
never in the code, so it isn't visible on GitHub.
