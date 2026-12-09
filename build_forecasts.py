"""Run once (or whenever OWID updates) to precompute every forecast,
using the data and forecast() from final_project.py.

    python build_forecasts.py

Writes data/latest.csv (each country's latest year: total, sources, population)
and data/forecasts.json:
    {"USA": {"name": "United States",
             "co2": {...forecast dict...},
             "sources": {"coal_co2": {...}, "oil_co2": {...}, ...}},
     ...}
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


def build():
    # Skip OWID's regions ("World", "Asia", ...): their codes start with OWID_
    real = co2[~co2.iso_code.str.startswith("OWID_")]
    Path("data").mkdir(exist_ok=True)
    save_latest(real)
    countries = real[["iso_code", "country"]].drop_duplicates().values

    out = {}
    for i, (iso, name) in enumerate(countries, 1):
        total = get_series(name, "co2")
        if (total.index >= 2000).sum() < MIN_YEARS:
            continue
        entry = {"name": name, "co2": forecast(total), "sources": {}}
        for src in SOURCES:
            s = get_series(name, src)
            if (s.index >= 2000).sum() >= MIN_YEARS and s.index.max() == total.index.max():
                try:
                    entry["sources"][src] = forecast(s)
                except Exception:
                    pass  # some tiny/erratic series won't fit; leave them out
        out[iso] = entry
        print(f"[{i}/{len(countries)}] {name}: {len(entry['sources'])} sources")

    Path("data").mkdir(exist_ok=True)
    Path("data/forecasts.json").write_text(json.dumps(out))
    print(f"Saved {len(out)} countries to data/forecasts.json")


if __name__ == "__main__":
    warnings.filterwarnings("ignore")
    build()
