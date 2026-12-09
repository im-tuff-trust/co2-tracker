"""Code shared by every page: loading the data, labels, colours, styling."""
import base64
import json

import pandas as pd
import streamlit as st

COUNTRY_PAGE = "views/country.py"
HOME_PAGE = "views/home.py"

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
ACCENT = "#d0502f"   # same as primaryColor in .streamlit/config.toml

# Countries with no CO2 figures of their own in OWID: iso -> (name, counted in)
NO_SEPARATE_DATA = {
    "MCO": ("Monaco", "FRA"),
    "SMR": ("San Marino", "ITA"),
    "VAT": ("Vatican City", "ITA"),
}


# ---------- Data (each loaded once, then cached) ----------
@st.cache_data
def load_forecasts():
    """Forecasts made by build_forecasts.py."""
    with open("data/forecasts.json") as f:
        return json.load(f)


@st.cache_data
def load_latest():
    """Each country's latest year: total, sources, population (leaderboard)."""
    return pd.read_csv("data/latest.csv")


@st.cache_data
def load_shapes():
    """Country outlines for the 3D globe (made by prepare_map_data.py)."""
    with open("data/countries.geojson") as f:
        return json.load(f)


@st.cache_data
def load_small_countries():
    """Points for countries too small to have an outline."""
    with open("data/small_countries.json") as f:
        return json.load(f)


# ---------- Navigation ----------
def go_to_country(iso):
    """Open the country page for an ISO code like 'USA'."""
    st.switch_page(COUNTRY_PAGE, query_params={"iso": iso})


# ---------- Styling ----------
@st.cache_data
def icon_uri(name):
    """A drawn icon from assets/ as a data: URI, so HTML can show it inline."""
    with open(f"assets/{name}.svg", "rb") as f:
        return "data:image/svg+xml;base64," + base64.b64encode(f.read()).decode()


def page_header(icon, title, subtitle=""):
    """Page title with one of our drawn icons in front of it."""
    st.markdown(f'''<div class="page-head"><img src="{icon_uri(icon)}" alt="">
                <h1>{title}</h1></div>''', unsafe_allow_html=True)
    if subtitle:
        st.markdown(f'<p class="subtitle">{subtitle}</p>', unsafe_allow_html=True)


def add_style():
    """Small CSS tweaks on top of the theme. Streamlit lets you inject a
    <style> tag; keep it short, because Streamlit's own class names can
    change between versions."""
    st.markdown("""
    <style>
      .block-container { padding-top: 4rem; max-width: 1200px; }  /* room for Streamlit's top bar */
      h1 { letter-spacing: -0.02em; }
      .page-head { display: flex; align-items: center; gap: 14px; }
      .page-head img { width: 56px; height: 56px; }
      .page-head h1 { padding: 0; }
      .subtitle { color: #6b6760; font-size: 1.1rem; margin-top: -0.6rem; }
      [data-testid="stMetric"] {
        background: white; border: 1px solid #e6e1d8;
        border-radius: 12px; padding: 14px 18px;
      }
    </style>
    """, unsafe_allow_html=True)
