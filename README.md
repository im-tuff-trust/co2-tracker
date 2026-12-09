# Our Carbon Footprint

An interactive website about the world's CO₂ emissions: a clickable 2D map and 3D satellite
globe, a 10-year forecast for every country, "What if?" scenarios by emission source, a
leaderboard, articles and a community forum.

Live at **https://ourcarbonfootprint.vercel.app**

## How it fits together

```
final_project.py     the forecasting model (the original Colab project)
build_forecasts.py   runs it for every country  -> data/forecasts.json, data/latest.csv
prepare_map_data.py  country outlines and dots   -> data/countries.geojson, data/small_countries.json

index.html           home: 2D map / 3D globe
country.html         one country: forecast + What if?   (country.html?iso=USA)
leaderboard.html     top emitters, total or per person, by sector
articles.html        articles from articles/*.md
community.html       forum, served by api/forum.js
web/                 shared CSS and JavaScript
```

The Python scripts run **on your computer**, once, to make the data files. The website only
reads those files, so Vercel hosts it as plain HTML/JavaScript, plus one small server
function (`api/forum.js`) for the forum.

## Update the data

```bash
pip install -r requirements.txt
python build_forecasts.py      # about 40 seconds
python prepare_map_data.py
```

Commit and push: Vercel redeploys automatically.

## Run it locally

```bash
node dev-server.js             # then open http://localhost:3000
```

## Add an article

Create `articles/04-your-title.md` with `# Title` on the first line and `> one-line summary`
on the second, then add `"04-your-title"` to `articles/index.json`.

## The forum's database

Posts are stored in Upstash Redis. In the Vercel dashboard: **Storage → Create Database →
Upstash (Redis) → connect it to this project**, then redeploy. Until then the Community page
says the forum isn't connected.

## Moderating the forum

In the Vercel dashboard: **Settings → Environment Variables → add `FORUM_ADMIN_PASSWORD`**
with a password only you know, then redeploy. On the Community page, click **Moderator** at the
bottom, enter the password, and Delete buttons appear on every post and reply. The password is
never in the code, so it isn't visible on GitHub.
