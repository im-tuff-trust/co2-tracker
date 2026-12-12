"""How good is the forecast? Test it on the past (a "backtest").

    python build_accuracy.py

The idea is the same as evaluate() in final_project.py: pretend it's an
earlier year (the "origin"), hide everything after it, forecast, then
compare with what really happened. Here we test the exact forecast() that
the website uses, against two simple rivals:

    straight line : a ruler through the last 10 years (your baseline)
    no change     : next year = this year, forever

Writes data/accuracy.json, read by accuracy.html.
"""
import json
import warnings

import numpy as np

from final_project import co2, forecast, get_series, HORIZON   # your notebook's code

ORIGINS = [2011, 2012, 2013, 2014, 2015]   # the blend was tuned on 2008-2010, so these are a fair test
EXAMPLE_ORIGIN = 2015                       # the one shown per country on the page
MIN_MT = 10                                 # skip tiny emitters, as evaluate() does


def straight_line(train, years):
    recent = train.tail(10)
    m, b = np.polyfit(recent.index, recent.values, 1)
    return np.clip(m * years + b, 0, None)


def build():
    real = co2[~co2.iso_code.str.startswith("OWID_")]
    countries = real[["iso_code", "country"]].drop_duplicates().values

    rows = []          # one row per (country, origin, years ahead)
    examples = {}      # iso -> what we'd have said in EXAMPLE_ORIGIN
    for iso, name in countries:
        s = get_series(name, "co2")
        for origin in ORIGINS:
            train = s[s.index <= origin]
            actual = s[s.index > origin]
            if len(actual) == 0 or train.index.max() != origin or train.iloc[-1] < MIN_MT:
                continue
            try:
                f = forecast(train)
            except Exception:
                continue        # the model couldn't fit this series
            years = np.array(f["f_years"])
            line = straight_line(train, years)
            for h, year in enumerate(years):
                if year not in actual.index:
                    continue
                a = actual[year]
                rows.append({"iso": iso, "origin": origin, "h": h + 1, "actual": a,
                             "ours": f["forecast"][h], "line": line[h], "same": train.iloc[-1],
                             "inside": f["low"][h] <= a <= f["high"][h]})
            if origin == EXAMPLE_ORIGIN:
                examples[iso] = {"f_years": f["f_years"], "forecast": f["forecast"],
                                 "low": f["low"], "high": f["high"],
                                 "line": np.round(line, 3).tolist()}

    ape = lambda r, k: abs(r[k] - r["actual"]) / r["actual"] * 100
    by_h = {}
    for h in range(1, HORIZON + 1):
        sub = [r for r in rows if r["h"] == h]
        if len(sub) < 20:
            continue
        by_h[h] = {
            "ours": round(float(np.median([ape(r, "ours") for r in sub])), 2),
            "line": round(float(np.median([ape(r, "line") for r in sub])), 2),
            "same": round(float(np.median([ape(r, "same") for r in sub])), 2),
            "inside": round(sum(r["inside"] for r in sub) / len(sub) * 100, 1),
            "n": len(sub),
        }

    # Per country: average error 5 years ahead (all origins)
    per_country = {}
    for iso in {r["iso"] for r in rows}:
        sub = [ape(r, "ours") for r in rows if r["iso"] == iso and r["h"] == 5]
        if sub:
            per_country[iso] = round(float(np.mean(sub)), 2)

    five = [r for r in rows if r["h"] == 5]
    out = {
        "origins": ORIGINS, "example_origin": EXAMPLE_ORIGIN, "min_mt": MIN_MT,
        "countries": len({r["iso"] for r in rows}),
        "by_horizon": by_h,
        "wins_vs_line_5y": round(sum(ape(r, "ours") < ape(r, "line") for r in five) / len(five) * 100, 1),
        "per_country_5y": per_country,
        "examples": examples,
    }
    with open("data/accuracy.json", "w") as f:
        json.dump(out, f)
    print(f"Tested {out['countries']} countries, {len(rows)} predictions")
    for h, d in by_h.items():
        print(f"  {h:2d} years ahead: ours {d['ours']:5.1f}%  line {d['line']:5.1f}%  "
              f"no change {d['same']:5.1f}%  inside 80% range {d['inside']:.0f}%")


if __name__ == "__main__":
    warnings.filterwarnings("ignore")
    build()
