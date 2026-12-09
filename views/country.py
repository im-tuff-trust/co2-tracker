"""Country page: 10-year forecast and the What if? scenarios.

The country comes from the URL: /country?iso=USA
"""
import numpy as np
import plotly.graph_objects as go
import streamlit as st

from common import (ACCENT, HOME_PAGE, NO_SEPARATE_DATA, SOURCE_COLORS,
                    SOURCE_LABELS, add_style, go_to_country, load_forecasts)

add_style()
fc = load_forecasts()

# ---------- Which country? Read it from the URL ----------
iso = st.query_params.get("iso", "").upper()

if iso in NO_SEPARATE_DATA:                     # Monaco, San Marino, Vatican
    name, host = NO_SEPARATE_DATA[iso]
    st.page_link(HOME_PAGE, label="← World map")
    st.title(name)
    st.info(f"**{name} has no separate CO₂ figures.** Our World in Data counts its "
            f"emissions as part of **{fc[host]['name']}**, so they're included there.")
    if st.button(f"See {fc[host]['name']}'s forecast →"):
        go_to_country(host)
    st.stop()

if iso not in fc:
    st.error("Country not found.")
    st.page_link(HOME_PAGE, label="← Back to the world map")
    st.stop()

entry = fc[iso]
total = entry["co2"]
sources = entry["sources"]
st.set_page_config(page_title=f"{entry['name']} · Our Carbon Footprint")  # browser tab title

# Rank and share of the world (all countries' latest year added up)
latest_all = {k: e["co2"]["values"][-1] for k, e in fc.items()}
rank = sorted(latest_all, key=latest_all.get, reverse=True).index(iso) + 1
share = latest_all[iso] / sum(latest_all.values()) * 100
share_text = f"{share:.1f}%" if share >= 0.1 else "<0.1%"

# ---------- Header ----------
st.page_link(HOME_PAGE, label="← World map")
st.title(entry["name"])
st.markdown(f'<p class="subtitle">#{rank} emitter in the world · '
            f"{share_text} of global fossil CO₂</p>", unsafe_allow_html=True)

# ---------- The what-if scenario (worked out before drawing anything) ----------
# Streamlit runs this file top to bottom, but the sliders sit lower on the page
# than the top chart. Their values are already in st.session_state when the
# page reruns, so we read them from there and both charts can use them.
PRESETS = {
    "Business as usual": {},
    "Coal phase-out": {"coal_co2": -25},
    "Green cement": {"cement_co2": -8},
    "Net-zero push": {"coal_co2": -20, "oil_co2": -8, "gas_co2": -5,
                      "cement_co2": -6, "flaring_co2": -15, "other_industry_co2": -5},
}
for src in SOURCE_LABELS:                      # sliders start at 0 (= trend)
    st.session_state.setdefault(f"rate_{src}", 0)
rates = {src: st.session_state[f"rate_{src}"] for src in sources}


def apply_preset(preset):
    """Runs as a callback: BEFORE the page reruns, so every chart sees it."""
    for src in SOURCE_LABELS:
        st.session_state[f"rate_{src}"] = preset.get(src, 0)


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
bau_total = sum(baseline.values()) if sources else None
scen_total = sum(scenario.values()) if sources else None
active = any(rates.values())

# ---------- Forecast ----------
last_year, last_val = total["years"][-1], total["values"][-1]
end_year, end_val = total["f_years"][-1], total["forecast"][-1]
fc_line = np.array(total["forecast"])
if active:
    # Scale the total forecast by how much the scenario changes the sources' sum
    scen_line = fc_line * scen_total / bau_total

c1, c2, c3 = st.columns(3)
c1.metric(f"Emissions in {last_year}", f"{last_val:,.1f} Mt")
if active:
    change = (scen_line[-1] - last_val) / last_val * 100
    c2.metric(f"What-if for {end_year}", f"{scen_line[-1]:,.1f} Mt", f"{change:+.1f}%",
              delta_color="inverse")
else:
    change = (end_val - last_val) / last_val * 100
    c2.metric(f"Forecast for {end_year}", f"{end_val:,.1f} Mt", f"{change:+.1f}%",
              delta_color="inverse")      # inverse: going down shows green
c3.metric("Likely range (80%)", f"{total['low'][-1]:,.0f} – {total['high'][-1]:,.0f} Mt")

fig_fc = go.Figure([
    go.Scatter(x=total["f_years"] + total["f_years"][::-1],
               y=total["high"] + total["low"][::-1],
               fill="toself", fillcolor="rgba(208,80,47,0.15)",
               line=dict(width=0), name="80% range", hoverinfo="skip"),
    go.Scatter(x=total["years"], y=total["values"], name="History",
               line=dict(color="#333", width=2)),
    go.Scatter(x=[last_year] + total["f_years"], y=[last_val] + total["forecast"],
               name="Forecast", mode="lines", line=dict(color=ACCENT, dash="dash", width=2)),
])
if active:
    fig_fc.add_trace(go.Scatter(
        x=[last_year] + total["f_years"], y=[last_val] + list(scen_line),
        name="What-if", mode="lines", line=dict(color="#2e9e5b", width=3)))
fig_fc.update_layout(height=380, yaxis_title="Mt CO₂", hovermode="x unified",
                     margin=dict(t=10, b=10), paper_bgcolor="rgba(0,0,0,0)",
                     plot_bgcolor="rgba(0,0,0,0)",
                     legend=dict(orientation="h", y=1.08))
st.plotly_chart(fig_fc, width="stretch")

# ---------- What if? ----------
st.header("What if?")
if not sources:
    st.info("Not enough data by source for this country to run scenarios.")
    st.stop()

st.write("Each source starts from its own forecast (business as usual). "
         "Move a slider to make that source shrink or grow **faster than its trend**, "
         "by that many percent every year. The chart at the top follows along.")

cols = st.columns(len(PRESETS))
for col, (label, preset) in zip(cols, PRESETS.items()):
    col.button(label, width="stretch", on_click=apply_preset, args=(preset,))

left, right = st.columns([1, 2], gap="large")
with left:
    for src in SOURCE_LABELS:
        if src in sources:
            st.slider(f"{SOURCE_LABELS[src]} (% per year)", -30, 10, key=f"rate_{src}")

f_years = next(iter(sources.values()))["f_years"]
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
                        margin=dict(t=10), paper_bgcolor="rgba(0,0,0,0)",
                        plot_bgcolor="rgba(0,0,0,0)")
    st.plotly_chart(fig_w, width="stretch")

    saved = bau_total[-1] - scen_total[-1]
    cumulative = (bau_total - scen_total).sum()
    m1, m2 = st.columns(2)
    m1.metric(f"{f_years[-1]} emissions", f"{scen_total[-1]:,.1f} Mt",
              f"{-saved:+,.1f} Mt vs. business as usual", delta_color="inverse")
    m2.metric(f"Total avoided {f_years[0]}–{f_years[-1]}", f"{cumulative:,.0f} Mt")

st.caption("Sources are forecast one by one, so their sum can differ a little "
           "from the total forecast. The what-if line on the top chart scales the "
           "total forecast by the same percentage. Forecast method: final_project.py.")
