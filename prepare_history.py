"""Historical borders for the map's time slider. Run once (borders don't change):

    python prepare_history.py

The map shows each year with the borders of that time: the German Empire,
British India, the Soviet Union... Two sources:

  1886-2019  CShapes 2.0 (ETH Zurich): every state and colony, with exact dates.
             https://icr.ethz.ch/data/cshapes/  Licence: CC BY-NC-SA 4.0
  1750-1885  historical-basemaps (A. Ourednik): world maps for 1715, 1783, 1800,
             1815 and 1880, each used until the next one.
             https://github.com/aourednik/historical-basemaps  Licence: GPL-3.0

Emissions only exist for TODAY's countries, so each historical unit gets an
estimate by land area: if pre-war Germany covered 30% of today's Poland, it gets
30% of Poland's emissions that year. For that, each unit stores "w": the share
of each of today's countries inside it. Today's borders: Natural Earth.

Wartime occupations (France and Poland in 1940, the Eastern Front, China...)
come from wars.py: the units they cut are split, year by year.

Writes data/history_borders.json (both sources; the page loads it only when
the slider goes before 2020).
"""
import json
import urllib.request
from datetime import date
from pathlib import Path

from shapely import make_valid
from shapely.geometry import Polygon, mapping, shape
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
from shapely.strtree import STRtree

from prepare_map_data import iso_code
from wars import zones_for

NE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/"
CSHAPES = "https://icr.ethz.ch/data/cshapes/CShapes-2.0.geojson"
BASEMAPS = "https://raw.githubusercontent.com/aourednik/historical-basemaps/master/geojson/world_{}.geojson"
CACHE = Path.home() / ".cache" / "co2-history"          # big downloads, kept outside the project

# historical-basemaps snapshot -> the years it's shown for
SNAPSHOTS = [(1715, 1750, 1782), (1783, 1783, 1799), (1800, 1800, 1814),
             (1815, 1815, 1879), (1880, 1880, 1885)]
# Who ruled a pre-1886 unit: the maps' SUBJECTO ("ruled by") field, as an empire
# id from HISTORICAL in web/common.js. (From 1886, the page works it out from
# today's countries instead.)
RULERS = {
    "United Kingdom": "GBR", "UK": "GBR", "United Kingdom of Great Britain and Ireland": "GBR",
    "British East India Company": "GBR", "France": "FRA", "Spain": "ESP", "Portugal": "PRT",
    "Netherlands": "NLD", "Neterlands": "NLD", "Dutch Republic": "NLD", "Russian Empire": "RUE",
    "Ottoman Empire": "OTT", "Austrian Empire": "HAB", "Austria": "HAB", "Austria Hungary": "HAB",
    "Manchu Empire": "QIN", "Qing Empire": "QIN", "Imperial Japan": "JPN",
    "United States of America": "USA", "United States": "USA",
}
# Colonies the maps list as ruling themselves: recognised by their name instead
NAME_HINTS = [("(UK)", "GBR"), ("British", "GBR"), ("Cape Colony", "GBR"), ("Canada", "GBR"),
              ("South Carolina", "GBR"),          # a British colony since 1663; the 1715 map lists it alone
              ("(FR)", "FRA"), ("French", "FRA"), ("(Spain)", "ESP"), ("Spanish", "ESP"),
              ("(Portugal)", "PRT"), ("Portuguese", "PRT"), ("Dutch", "NLD"), ("(Netherlands)", "NLD")]


def ruler(props, year):
    r = RULERS.get(props.get("SUBJECTO")) or RULERS.get(props.get("NAME"))
    if r:
        return r
    for hint, empire in NAME_HINTS:
        if hint in props["NAME"] and not (hint == "Cape Colony" and year < 1806):   # Dutch until 1806
            return empire
    return None


SIMPLIFY = 0.08          # degrees: plenty for a world map, and keeps the file small
MIN_SHARE = 0.002        # ignore slivers under 0.2% of a country (border wobble)


def download(url, name):
    CACHE.mkdir(parents=True, exist_ok=True)
    path = CACHE / name
    if not path.exists():
        print("downloading", url)
        urllib.request.urlretrieve(url, path)
    return json.loads(path.read_text())


def clean(geom):
    """Fix broken polygons and keep only the areas (no stray lines or points)."""
    geom = make_valid(geom)
    if geom.geom_type == "GeometryCollection":
        geom = unary_union([g for g in geom.geoms if g.geom_type in ("Polygon", "MultiPolygon")])
    return geom


def small_geometry(geom):
    """Simplify, drop crumbs, round to 2 decimals, outer rings clockwise."""
    g = geom.simplify(SIMPLIFY, preserve_topology=True)
    parts = list(g.geoms) if g.geom_type == "MultiPolygon" else [g]
    biggest = max(p.area for p in parts) if parts else 0
    # Outer rings clockwise: the order the map library (d3) expects
    parts = [orient(p, sign=-1.0) for p in parts if p.area >= min(0.02, biggest)]
    if not parts:
        return None

    def r(c):
        return [r(x) for x in c] if isinstance(c[0], (list, tuple)) else [round(c[0], 2), round(c[1], 2)]
    m = mapping(parts[0] if len(parts) == 1 else unary_union(parts))
    return {"type": m["type"], "coordinates": r(m["coordinates"])}


def year_span(start, end):
    """CShapes gives exact dates; a unit is shown for each year it existed on 1 July."""
    years = [y for y in range(start.year, end.year + 1) if start <= date(y, 7, 1) <= end]
    return (years[0], years[-1]) if years else None


def outline_shape(outline):
    """wars.py outline -> shapely: one polygon [(lon, lat), ...] or a list of them."""
    if isinstance(outline[0][0], (int, float)):
        return make_valid(Polygon(outline))
    return unary_union([make_valid(Polygon(o)) for o in outline])     # they may overlap


def add_with_wars(add, name, span, geom):
    """Add a unit; in the years wars.py says it was (partly) occupied, add the
    occupied pieces (owned by the occupier) and the free rest instead."""
    # Years in a row with the same zones form one stretch
    stretches = []
    for y in range(span[0], span[1] + 1):
        key = [(owner, id(outline)) for owner, outline in zones_for(name, y)]
        if stretches and stretches[-1][2] == key:
            stretches[-1][1] = y
        else:
            stretches.append([y, y, key])
    for start, end, key in stretches:
        zones = zones_for(name, start)
        if not zones:
            add(name, start, end, geom)
            continue
        rest, free = geom, []
        for owner, outline in zones:
            piece = rest if outline is None else clean(rest.intersection(outline_shape(outline)))
            if piece.is_empty:
                continue
            rest = clean(rest.difference(piece))
            if owner is None:
                free.append(piece)
            else:
                add(name, start, end, piece, owner, war=True)
        rest = unary_union([rest] + free)
        if not rest.is_empty:
            add(name, start, end, rest)


def main():
    # ----- Today's countries, to share out emissions -----
    today = download(NE + "ne_50m_admin_0_countries.geojson", "ne_50m.geojson")
    modern, modern_iso = [], []
    for f in today["features"]:
        iso = iso_code(f["properties"])
        if iso:
            modern.append(clean(shape(f["geometry"])))
            modern_iso.append(iso)
    tree = STRtree(modern)

    def shares(geom):
        """{iso: share of that country inside geom}, and the country covering most of geom."""
        w, best, best_area = {}, None, 0
        for i in tree.query(geom):
            inter = geom.intersection(modern[i]).area
            if inter <= 0:
                continue
            share = inter / modern[i].area
            if share >= MIN_SHARE:
                w[modern_iso[i]] = w.get(modern_iso[i], 0) + share
            if inter > best_area:
                best, best_area = modern_iso[i], inter
        return {k: round(min(v, 1), 3) for k, v in w.items()}, best

    out = []

    def add(name, start, end, geom, owner=False, war=False):
        geom = clean(geom)
        if geom.is_empty:
            return
        w, main_iso = shares(geom)
        small = small_geometry(geom)
        if not main_iso or not small:
            return                               # open sea, or too small to see
        unit = {"name": name, "from": start, "to": end, "iso": main_iso, "w": w, "geometry": small}
        if owner is not False:
            unit["owner"] = owner                # pre-1886: the empire it belonged to (or null)
        if war:
            unit["war"] = True                   # occupied in wartime: owner is the occupier
        out.append(unit)

    # ----- 1750-1885: historical-basemaps -----
    for snap, start, end in SNAPSHOTS:
        g = download(BASEMAPS.format(snap), f"world_{snap}.geojson")
        n = len(out)
        for f in g["features"]:
            name = f["properties"].get("NAME")
            if name and f["geometry"]:
                add(name, start, end, shape(f["geometry"]), ruler(f["properties"], snap))
        print(f"{snap} map ({start}-{end}): {len(out) - n} units")

    # ----- 1886-2019: CShapes 2.0 -----
    g = download(CSHAPES, "cshapes2.geojson")
    n = len(out)
    for f in g["features"]:
        p = f["properties"]
        span = year_span(date(p["gwsyear"], p["gwsmonth"], p["gwsday"]),
                         date(p["gweyear"], p["gwemonth"], p["gweday"]))
        if span:
            add_with_wars(add, p["cntry_name"], span, clean(shape(f["geometry"])))
    print(f"CShapes (1886-2019): {len(out) - n} units")

    Path("data/history_borders.json").write_text(json.dumps(
        {"sources": {"1750-1885": "historical-basemaps (GPL-3.0)", "1886-2019": "CShapes 2.0 (CC BY-NC-SA 4.0)"},
         "features": out}, separators=(",", ":"), ensure_ascii=False))
    print(f"Saved {len(out)} units to data/history_borders.json")


if __name__ == "__main__":
    main()
