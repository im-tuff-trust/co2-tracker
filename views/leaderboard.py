"""Leaderboard: the top emitters, total or per person, for chosen sectors."""
import plotly.graph_objects as go
import streamlit as st

from common import (SOURCE_COLORS, SOURCE_LABELS, add_style, go_to_country,
                    load_forecasts, load_latest, page_header)

add_style()
df = load_latest()
df = df[df.iso_code.isin(load_forecasts())]       # countries that have a page
year = int(df.year.max())

page_header("podium", "Leaderboard", f"Who emits the most fossil CO₂ ({year})?")

# ---------- Controls ----------
c1, c2, c3 = st.columns([1.2, 2.5, 1], gap="large")
with c1:
    measure = st.radio("Measure", ["Total", "Per person"], horizontal=True)
    big_only = st.checkbox("Only countries over 1 million people",
                           value=(measure == "Per person"),
                           help="Per person, tiny oil states and islands fill the top spots.")
with c2:
    label_to_col = {v: k for k, v in SOURCE_LABELS.items()}
    chosen = st.multiselect("Sectors", list(label_to_col), default=list(label_to_col))
with c3:
    top_n = st.selectbox("Show top", [10, 20, 50], index=0)

if not chosen:
    st.warning("Pick at least one sector.")
    st.stop()
cols = [label_to_col[c] for c in chosen]

# ---------- Compute the ranking ----------
# Missing sector values mean "none reported": treat as 0
data = df.copy()
data[cols] = data[cols].fillna(0)
if big_only:
    data = data[data.population >= 1_000_000]
if measure == "Per person":
    # Mt -> tonnes is x 1,000,000; then divide by people
    for c in cols:
        data[c] = data[c] * 1e6 / data.population
    unit = "t CO₂ per person"
else:
    unit = "Mt CO₂"
data["value"] = data[cols].sum(axis=1)
top = data.nlargest(top_n, "value").reset_index(drop=True)

# ---------- Chart: one bar per country, split by sector ----------
fig = go.Figure()
for c in cols:
    fig.add_trace(go.Bar(y=top.country, x=top[c], name=SOURCE_LABELS[c],
                         orientation="h", marker_color=SOURCE_COLORS[c],
                         hovertemplate="%{y}: %{x:,.2f} " + unit + "<extra>"
                                       + SOURCE_LABELS[c] + "</extra>"))
fig.update_layout(
    barmode="stack", height=120 + 28 * len(top), xaxis_title=unit,
    yaxis=dict(autorange="reversed"),              # #1 at the top
    legend=dict(orientation="h", y=1.02, yanchor="bottom"),
    margin=dict(l=10, r=10, t=40, b=10),
    paper_bgcolor="rgba(0,0,0,0)", plot_bgcolor="rgba(0,0,0,0)",
)
st.plotly_chart(fig, width="stretch")

# ---------- Table: click a row to open that country ----------
st.caption("Click a row to open that country's page.")
table = top[["country", "value"]].rename(columns={"country": "Country", "value": unit})
table.index = table.index + 1                      # rank starts at 1
event = st.dataframe(
    table, on_select="rerun", selection_mode="single-row", width="stretch",
    column_config={unit: st.column_config.NumberColumn(format="%.2f")},
)
if event.selection.rows:
    go_to_country(top.iso_code.iloc[event.selection.rows[0]])
