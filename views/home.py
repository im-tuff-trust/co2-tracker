"""Home page: the world map (2D) or satellite globe (3D).
Clicking a country opens its own page."""
import base64

import numpy as np
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
import pydeck as pdk
import streamlit as st
from plotly.colors import sample_colorscale

from common import (add_style, go_to_country, load_forecasts, load_shapes,
                    load_small_countries, page_header)

add_style()
fc = load_forecasts()

# One row per country with its latest emissions
latest = pd.DataFrame([
    {"iso": iso, "country": e["name"],
     "year": e["co2"]["years"][-1], "co2": e["co2"]["values"][-1]}
    for iso, e in fc.items()
])
# Emissions span 0.01 to 12,000 Mt, so colour on a log scale (log10: 1 step = 10x)
latest["log_co2"] = np.log10(latest.co2)
year = int(latest.year.max())
LOG_MIN, LOG_MAX = -1, 4          # colour scale covers 0.1 Mt ... 10,000 Mt

small = pd.DataFrame(load_small_countries()).merge(
    latest[["iso", "co2", "log_co2"]], on="iso", how="left")


def clicked_iso(points_or_objects):
    """Work out which country was clicked, whatever kind of shape it was."""
    for item in points_or_objects:
        props = item.get("properties", item)          # globe outlines keep data in 'properties'
        iso = props.get("location") or props.get("iso") or props.get("customdata")
        if isinstance(iso, list):
            iso = iso[0]
        if iso:
            return iso


# ---------- Header ----------
page_header("globe", "Our Carbon Footprint",
            "Where the world's carbon emissions are heading. Click any country "
            f"to see its forecast to {year + 10} and test “what if?” scenarios.")

map_col, side_col = st.columns([3, 1], gap="large")

with map_col:
    # Remember 2D/3D across pages: widget values are forgotten when you leave
    # a page, so copy the choice into a plain session_state key
    st.session_state.setdefault("map_view", "2D map")
    view = st.segmented_control("View", ["2D map", "3D globe"],
                                default=st.session_state.map_view,
                                label_visibility="collapsed")
    if view:
        st.session_state.map_view = view

    # ---------- 2D: Plotly choropleth ----------
    if st.session_state.map_view == "2D map":
        fig = px.choropleth(
            latest, locations="iso", color="log_co2", hover_name="country",
            hover_data={"co2": ":,.1f", "year": True, "log_co2": False, "iso": False},
            labels={"co2": "Mt CO₂"}, range_color=(LOG_MIN, LOG_MAX),
            color_continuous_scale="OrRd", projection="natural earth",
        )
        # Small countries as dots, coloured on the same scale as the map
        has = small[small.has_data]
        fig.add_trace(go.Scattergeo(
            lat=has.lat, lon=has.lon, customdata=has.iso, text=has.name,
            marker=dict(size=7, color=has.log_co2, coloraxis="coloraxis",
                        line=dict(color="white", width=1)),
            hovertemplate="<b>%{text}</b><extra></extra>", showlegend=False))
        none = small[~small.has_data]
        fig.add_trace(go.Scattergeo(
            lat=none.lat, lon=none.lon, customdata=none.iso, text=none.name,
            marker=dict(size=7, color="#b5b0a8", line=dict(color="white", width=1)),
            hovertemplate="<b>%{text}</b><br>No separate data<extra></extra>",
            showlegend=False))
        fig.update_layout(
            height=560, margin=dict(l=0, r=0, t=0, b=0),
            paper_bgcolor="rgba(0,0,0,0)", geo=dict(bgcolor="rgba(0,0,0,0)"),
            coloraxis_colorbar=dict(
                title="Mt CO₂", tickvals=[-1, 0, 1, 2, 3, 4], len=0.6, thickness=12,
                ticktext=["0.1", "1", "10", "100", "1k", "10k"]),
        )
        fig.update_geos(showframe=False, showcoastlines=False, showland=True,
                        landcolor="#ece8e0")
        event = st.plotly_chart(fig, on_select="rerun", selection_mode="points",
                                width="stretch", key="map2d")
        iso = clicked_iso(event.selection.points) if event else None

    # ---------- 3D: pydeck globe with a satellite image ----------
    else:
        @st.cache_data
        def globe_data():
            """Give every outline and dot its fill colour (RGBA, 0-255)."""
            def rgba(log_value, alpha):
                if log_value is None or np.isnan(log_value):
                    return [181, 176, 168, alpha]            # grey: no data
                t = float(np.clip((log_value - LOG_MIN) / (LOG_MAX - LOG_MIN), 0, 1))
                r, g, b = sample_colorscale("OrRd", t)[0][4:-1].split(",")
                return [int(float(r)), int(float(g)), int(float(b)), alpha]

            values = dict(zip(latest.iso, latest.co2))
            shapes = load_shapes()
            features = []
            for ft in shapes["features"]:
                iso = ft["properties"]["iso"]
                co2 = values.get(iso)
                features.append({**ft, "properties": {
                    **ft["properties"],
                    "fill": rgba(np.log10(co2) if co2 else None, 150),
                    "label": f"{co2:,.1f} Mt CO₂" if co2 else "No data"}})
            dots = small.assign(
                fill=[rgba(v, 230) for v in small.log_co2],
                label=[f"{v:,.2f} Mt CO₂" if v == v else "No separate data"
                       for v in small.co2])
            return {"type": "FeatureCollection", "features": features}, dots.to_dict("records")

        @st.cache_data
        def satellite_image():
            """The satellite photo as a data: URI (the picture itself, as text).
            pydeck treats any *.jpg string that isn't an http:// address as a
            file on disk, so we read the file ourselves and pass the result.
            pydeck also reads plain strings as formulas (that's how
            get_position="[lon, lat]" works), so wrap it in quotes to say
            "this is just text"."""
            with open("assets/blue_marble.jpg", "rb") as f:
                return "'data:image/jpeg;base64," + base64.b64encode(f.read()).decode() + "'"

        shapes, dots = globe_data()
        deck = pdk.Deck(
            views=[pdk.View(type="_GlobeView", controller=True)],
            initial_view_state=pdk.ViewState(latitude=25, longitude=10, zoom=1.6),
            map_style=None,              # a globe can't use a flat basemap
            layers=[
                # NASA Blue Marble: one satellite photo of the whole Earth,
                # stretched from -180..180 longitude and -90..90 latitude
                pdk.Layer("BitmapLayer", id="satellite",
                          image=satellite_image(),
                          bounds=[-180, -90, 180, 90]),
                pdk.Layer("GeoJsonLayer", id="countries", data=shapes,
                          get_fill_color="properties.fill",
                          get_line_color=[255, 255, 255, 90], line_width_min_pixels=0.5,
                          pickable=True, auto_highlight=True),
                pdk.Layer("ScatterplotLayer", id="small", data=dots,
                          get_position="[lon, lat]", get_fill_color="fill",
                          get_radius=70000, radius_min_pixels=4, stroked=True,
                          get_line_color=[255, 255, 255], line_width_min_pixels=1,
                          pickable=True, auto_highlight=True),
            ],
            tooltip={"html": "<b>{name}</b><br/>{label}"},
        )
        event = st.pydeck_chart(deck, on_select="rerun", selection_mode="single-object",
                                height=560, key="map3d")
        objects = event.selection.get("objects", {}) if event else {}
        iso = clicked_iso([o for layer in objects.values() for o in layer])
        st.caption("Drag to spin the globe, scroll to zoom. "
                   "Satellite image: NASA Blue Marble.")

    if iso:
        go_to_country(iso)
    st.caption(f"Colour = fossil CO₂ emissions in {year} (log scale). Small countries "
               "are dots. Data: Our World in Data. Outlines: Natural Earth.")

# ---------- Right column: search + biggest emitters ----------
with side_col:
    name_to_iso = dict(zip(latest.country, latest.iso))
    pick = st.selectbox("Find a country", sorted(name_to_iso), index=None,
                        placeholder="Type a name…")
    if pick:
        go_to_country(name_to_iso[pick])

    st.subheader(f"Biggest emitters, {year}")
    for row in latest.nlargest(10, "co2").itertuples():
        if st.button(f"{row.country} · {row.co2:,.0f} Mt", key=f"top_{row.iso}",
                     width="stretch"):
            go_to_country(row.iso)
