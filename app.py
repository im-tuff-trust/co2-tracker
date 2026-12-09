"""CO2 Tracker: click a country on the map to see its 10-year forecast,
then play "What if?" with each emission source.

    streamlit run app.py
"""
import json

import numpy as np
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
import streamlit as st

st.set_page_config(page_title="CO₂ Tracker", layout="wide")

SOURCE_LABELS = {
    "coal_co2": "Coal",
    "oil_co2": "Oil",
    "gas_co2": "Gas",
    "cement_co2": "Cement",
    "flaring_co2": "Flaring",
    "other_industry_co2": "Other industry",
}
SOURCE_COLORS = {
    "coal_co2": "#4b4b4b",
    "oil_co2": "#c0603a",
    "gas_co2": "#3b82c4",
    "cement_co2": "#a39e93",
    "flaring_co2": "#e0a526",
    "other_industry_co2": "#7a5ea8",
}

# Presets: % change per year applied on top of each source's own trend
PRESETS = {
    "Business as usual": {},
    "Coal phase-out": {"coal_co2": -25},
    "Green cement": {"cement_co2": -8},
    "Net-zero push": {"coal_co2": -20, "oil_co2": -8, "gas_co2": -5,
                      "cement_co2": -6, "flaring_co2": -15, "other_industry_co2": -5},
}


# ---------- Load the precomputed forecasts (cached: runs once) ----------
@st.cache_data
def load_forecasts():
    with open("data/forecasts.json") as f:
        return json.load(f)


fc = load_forecasts()
names = {iso: e["name"] for iso, e in fc.items()}
iso_by_name = {v: k for k, v in names.items()}

# Remember the chosen country across reruns (Streamlit reruns the whole
# script every time you click or move a slider)
if "iso" not in st.session_state:
    st.session_state.iso = "USA"

st.title("🌍 CO₂ Tracker")
st.caption("Click a country to see its emissions forecast for the next 10 years. "
           "Data: Our World in Data. Forecast: damped trend + 10-year linear trend.")

# ---------- The world map ----------
latest = pd.DataFrame([
    {"iso": iso, "country": e["name"],
     "year": e["co2"]["years"][-1], "co2": e["co2"]["values"][-1]}
    for iso, e in fc.items()
])
# Emissions span 0.01 to 12,000 Mt, so colour on a log scale or everything
# except China and the US looks the same
latest["log_co2"] = np.log10(latest.co2)

fig_map = px.choropleth(
    latest, locations="iso", color="log_co2", hover_name="country",
    hover_data={"co2": ":,.1f", "year": True, "log_co2": False, "iso": False},
    color_continuous_scale="OrRd", projection="natural earth",
)
fig_map.update_layout(
    height=520, margin=dict(l=0, r=0, t=0, b=0),
    coloraxis_colorbar=dict(
        title="Mt CO₂", tickvals=[0, 1, 2, 3, 4],
        ticktext=["1", "10", "100", "1,000", "10,000"]),
)
fig_map.update_geos(showframe=False, showcoastlines=False)

event = st.plotly_chart(fig_map, on_select="rerun", selection_mode="points",
                        width="stretch", key="map")
points = event.selection.points if event else []
if points:
    p = points[0]
    clicked = p.get("location") or latest.iso.iloc[p.get("point_index", 0)]
    if clicked in fc and clicked != st.session_state.get("last_click"):
        st.session_state.iso = clicked
        st.session_state.last_click = clicked

# A search box as well, for small countries that are hard to click
choice = st.selectbox("…or search for a country", sorted(iso_by_name),
                      index=sorted(iso_by_name).index(names[st.session_state.iso]))
if iso_by_name[choice] != st.session_state.iso:
    st.session_state.iso = iso_by_name[choice]
    st.rerun()

entry = fc[st.session_state.iso]
total = entry["co2"]
sources = entry["sources"]

# ---------- Forecast chart ----------
st.header(f"{entry['name']}: forecast to {total['f_years'][-1]}")

last_val, end_val = total["values"][-1], total["forecast"][-1]
change = (end_val - last_val) / last_val * 100
c1, c2, c3 = st.columns(3)
c1.metric(f"Emissions in {total['years'][-1]}", f"{last_val:,.1f} Mt")
c2.metric(f"Forecast for {total['f_years'][-1]}", f"{end_val:,.1f} Mt", f"{change:+.1f}%",
          delta_color="inverse")
c3.metric("80% range", f"{total['low'][-1]:,.0f} – {total['high'][-1]:,.0f} Mt")

fig_fc = go.Figure([
    go.Scatter(x=total["f_years"] + total["f_years"][::-1],
               y=total["high"] + total["low"][::-1],
               fill="toself", fillcolor="rgba(220,80,50,0.15)",
               line=dict(width=0), name="80% range", hoverinfo="skip"),
    go.Scatter(x=total["years"], y=total["values"], name="History",
               line=dict(color="#333")),
    go.Scatter(x=[total["years"][-1]] + total["f_years"],
               y=[total["values"][-1]] + total["forecast"],
               name="Forecast", line=dict(color="#d0502f", dash="dash")),
])
fig_fc.update_layout(height=380, yaxis_title="Mt CO₂", hovermode="x unified",
                     margin=dict(t=10))
st.plotly_chart(fig_fc, width="stretch")

# ---------- What if? ----------
st.header("What if?")
if not sources:
    st.info("Not enough data by source for this country to run scenarios.")
    st.stop()

st.write("Each source starts from its own forecast (business as usual). "
         "Move a slider to make that source shrink or grow **faster than its trend**, "
         "by that many percent every year.")

# Preset buttons write straight into the sliders' saved values
cols = st.columns(len(PRESETS))
for col, (label, preset) in zip(cols, PRESETS.items()):
    if col.button(label, width="stretch"):
        for src in SOURCE_LABELS:
            st.session_state[f"rate_{src}"] = preset.get(src, 0)

left, right = st.columns([1, 2])
rates = {}
for src in SOURCE_LABELS:                      # sliders start at 0 (= trend)
    st.session_state.setdefault(f"rate_{src}", 0)
with left:
    for src in SOURCE_LABELS:
        if src in sources:
            rates[src] = st.slider(f"{SOURCE_LABELS[src]} (% per year)", -30, 10,
                                   key=f"rate_{src}")


def apply_scenario(sources, rates):
    """The what-if algorithm.

    For each source:  adjusted[t] = baseline[t] * (1 + rate) ** (years since last data)
    A rate of -10% means "10% less each year than the trend would give".
    The scenario total is the sum of the adjusted sources.
    """
    out = {}
    for src, d in sources.items():
        years = np.array(d["f_years"])
        steps = years - d["years"][-1]                      # 1, 2, ..., 10
        factor = (1 + rates.get(src, 0) / 100) ** steps
        out[src] = np.array(d["forecast"]) * factor
    return out


baseline = {src: np.array(d["forecast"]) for src, d in sources.items()}
scenario = apply_scenario(sources, rates)
f_years = next(iter(sources.values()))["f_years"]
bau_total = sum(baseline.values())
scen_total = sum(scenario.values())

with right:
    fig_w = go.Figure()
    for src in SOURCE_LABELS:
        if src in scenario:
            fig_w.add_trace(go.Scatter(
                x=f_years, y=scenario[src], name=SOURCE_LABELS[src], stackgroup="one",
                line=dict(width=0.5, color=SOURCE_COLORS[src])))
    fig_w.add_trace(go.Scatter(x=f_years, y=bau_total, name="Business as usual",
                               line=dict(color="black", dash="dash", width=2)))
    fig_w.update_layout(height=420, yaxis_title="Mt CO₂", hovermode="x unified",
                        margin=dict(t=10))
    st.plotly_chart(fig_w, width="stretch")

    saved = bau_total[-1] - scen_total[-1]
    cumulative = (bau_total - scen_total).sum()
    m1, m2 = st.columns(2)
    m1.metric(f"{f_years[-1]} emissions", f"{scen_total[-1]:,.1f} Mt",
              f"{-saved:+,.1f} Mt vs. business as usual", delta_color="inverse")
    m2.metric(f"Total avoided {f_years[0]}–{f_years[-1]}", f"{cumulative:,.0f} Mt")

st.caption("Note: sources are forecast one by one, so their sum can differ a little "
           "from the total-CO₂ forecast above.")
