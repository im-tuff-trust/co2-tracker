"""Run once (or whenever OWID updates) to precompute every forecast,
using the data and forecast() from final_project.py.

    python build_forecasts.py

Writes data/latest.csv (each country's latest year: total, sources, population),
data/years/<year>.csv (the same for every year since 1750, for the leaderboard's time slider),
and the forecasts in two sizes, so pages only download what they need:
    data/summary.json      every country: name, history and total forecast (map, leaderboard)
    data/country/USA.json  one country in full, sources too (country page):
        {"name": "United States", "co2": {...forecast dict...},
         "sources": {"coal_co2": {...}, "oil_co2": {...}, ...},
         "population": {"years": [...], "values": [...]}}
"""
import json
import warnings
from pathlib import Path

from final_project import co2, forecast, get_series   # your notebook's code

# The emission sources that add up to total CO2 (OWID column names)
SOURCES = ["coal_co2", "oil_co2", "gas_co2", "cement_co2", "flaring_co2", "other_industry_co2"]
MIN_YEARS = 12  # need enough history (since 2000) to fit a model


def save_latest(countries_df):
    """Latest year with CO2 data, per country: used by the leaderboard."""
    cols = ["country", "iso_code", "year", "population", "co2"] + SOURCES
    rows = countries_df[countries_df.co2.notna()].sort_values("year").groupby("iso_code").tail(1)
    rows[cols].to_csv("data/latest.csv", index=False)
    print(f"Saved {len(rows)} countries to data/latest.csv")


def save_years(countries_df):
    """Every year since the data starts, one small file each: the leaderboard loads
    only the year it shows."""
    folder = Path("data/years")
    folder.mkdir(exist_ok=True)
    for old in folder.glob("*.csv"):
        old.unlink()
    cols = ["iso_code", "population", "co2"] + SOURCES
    rows = countries_df[countries_df.co2.notna() & (countries_df.co2 > 0)]
    for year, df in rows.groupby("year"):
        df = df[cols].round({c: 3 for c in ["co2"] + SOURCES})
        df["population"] = df.population.round().astype("Int64")      # whole people, no ".0"
        df.to_csv(folder / f"{int(year)}.csv", index=False)
    print(f"Saved {rows.year.nunique()} years to data/years/")


def build():
    # Skip OWID's regions ("World", "Asia", ...): their codes start with OWID_
    real = co2[~co2.iso_code.str.startswith("OWID_")]
    Path("data").mkdir(exist_ok=True)
    save_latest(real)
    save_years(real)
    countries = real[["iso_code", "country"]].drop_duplicates().values

    out = {}
    for i, (iso, name) in enumerate(countries, 1):
        total = get_series(name, "co2")
        if (total.index >= 2000).sum() < MIN_YEARS:
            continue
        entry = {"name": name, "co2": forecast(total), "sources": {}}
        # Population by year (for "per person" on the Compare page)
        pop = co2[co2.country == name].set_index("year").population.dropna()
        entry["population"] = {"years": pop.index.astype(int).tolist(), "values": pop.astype(int).tolist()}
        for src in SOURCES:
            s = get_series(name, src)
            if (s.index >= 2000).sum() >= MIN_YEARS and s.index.max() == total.index.max():
                try:
                    entry["sources"][src] = forecast(s)
                except Exception:
                    pass  # some tiny/erratic series won't fit; leave them out
        out[iso] = entry
        print(f"[{i}/{len(countries)}] {name}: {len(entry['sources'])} sources")

    save(out)


def save(out):
    """Write the small summary file and one file per country."""
    folder = Path("data/country")
    folder.mkdir(parents=True, exist_ok=True)
    for old in folder.glob("*.json"):           # countries that dropped out
        old.unlink()
    summary = {}
    for iso, e in out.items():
        (folder / f"{iso}.json").write_text(json.dumps(e, separators=(",", ":")))
        c = e["co2"]
        summary[iso] = {"name": e["name"], "years": c["years"], "values": c["values"],
                        "f_years": c["f_years"], "forecast": c["forecast"]}
    Path("data/summary.json").write_text(json.dumps(summary, separators=(",", ":")))
    print(f"Saved {len(out)} countries to data/summary.json and data/country/")


if __name__ == "__main__":
    warnings.filterwarnings("ignore")
    build()
