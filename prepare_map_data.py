"""Make the map files the app needs. Run after build_forecasts.py:

    python prepare_map_data.py

Writes:
  data/countries.geojson     country outlines for the 3D globe (Natural Earth 1:110m)
  data/small_countries.json  a point for every country too small to appear in
                             those outlines (Andorra, Singapore, Malta, ...),
                             so the app can draw it as a clickable dot
  data/iso2.json             3-letter -> 2-letter country codes (CHN -> CN), which
                             the browser needs to translate country names

Country shapes: Natural Earth (public domain), https://www.naturalearthdata.com
"""
import json
import urllib.request

NE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/"

# Places Natural Earth draws as part of another country, so they have no
# point of their own in its files: (lat, lon) typed in by hand
EXTRA_POINTS = {
    "BES": (12.15, -68.27),    # Bonaire
    "GUF": (4.0, -53.0),       # French Guiana
    "GLP": (16.25, -61.55),    # Guadeloupe
    "MTQ": (14.64, -61.02),    # Martinique
    "MYT": (-12.83, 45.15),    # Mayotte
    "REU": (-21.11, 55.53),    # Réunion
}

# Two-letter codes for places Natural Earth folds into another country
EXTRA_ISO2 = {"BES": "BQ", "GUF": "GF", "GLP": "GP", "MTQ": "MQ", "MYT": "YT", "REU": "RE"}

# Countries OWID has no CO2 figures for: their emissions are counted in a
# neighbour's. They still get a (grey) dot so they aren't just missing.
NO_SEPARATE_DATA = {"MCO": "Monaco", "SMR": "San Marino", "VAT": "Vatican City"}


def download(name):
    with urllib.request.urlopen(NE + name) as r:
        return json.load(r)


def iso_code(props):
    """Natural Earth uses -99 when a code is disputed; fall back to other fields."""
    for key in ("ISO_A3", "ISO_A3_EH", "ADM0_A3"):
        if props.get(key) and props[key] != "-99":
            return props[key]


def round_coords(c):
    """Round coordinates to 2 decimals (about 1 km): makes the file 3x smaller."""
    if isinstance(c, (int, float)):
        return round(c, 2)
    return [round_coords(x) for x in c]


def main():
    forecasts = json.load(open("data/forecasts.json"))

    # 1) Outlines for the globe, keeping only the fields the app uses
    big = download("ne_110m_admin_0_countries.geojson")
    features = []
    for ft in big["features"]:
        iso = iso_code(ft["properties"])
        geom = ft["geometry"]
        geom["coordinates"] = round_coords(geom["coordinates"])
        features.append({"type": "Feature", "geometry": geom,
                         "properties": {"iso": iso, "name": ft["properties"]["NAME"]}})
    with open("data/countries.geojson", "w") as f:
        json.dump({"type": "FeatureCollection", "features": features}, f)
    have_shape = {ft["properties"]["iso"] for ft in features}

    # 2) A point for every country without an outline
    detailed = download("ne_50m_admin_0_countries.geojson")
    label_points = {iso_code(ft["properties"]):
                    (ft["properties"]["LABEL_Y"], ft["properties"]["LABEL_X"])
                    for ft in detailed["features"]}
    label_points.update(EXTRA_POINTS)

    small = []
    wanted = [(iso, e["name"], True) for iso, e in forecasts.items() if iso not in have_shape]
    wanted += [(iso, name, False) for iso, name in NO_SEPARATE_DATA.items()]
    for iso, name, has_data in wanted:
        if iso not in label_points:
            print("  no location for", iso, name)
            continue
        lat, lon = label_points[iso]
        small.append({"iso": iso, "name": name, "lat": lat, "lon": lon, "has_data": has_data})
    with open("data/small_countries.json", "w") as f:
        json.dump(small, f, indent=0)

    # 3) Two-letter codes, for translating country names in the browser
    iso2 = {}
    for ft in detailed["features"]:
        p = ft["properties"]
        # Only real 2-letter codes (Natural Earth has e.g. "CN-TW" for Taiwan in ISO_A2)
        two = next((p[k] for k in ("ISO_A2", "ISO_A2_EH")
                    if p.get(k) and len(p[k]) == 2 and p[k].isalpha()), None)
        if two and iso_code(p):
            iso2[iso_code(p)] = two
    iso2.update(EXTRA_ISO2)
    with open("data/iso2.json", "w") as f:
        json.dump(dict(sorted(iso2.items())), f)

    print(f"Saved {len(features)} outlines, {len(small)} small-country points, "
          f"{len(iso2)} two-letter codes")


if __name__ == "__main__":
    main()
