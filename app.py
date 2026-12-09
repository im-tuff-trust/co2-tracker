"""Our Carbon Footprint: the router. It lists the pages, draws the sidebar
and shows the page you picked.

    streamlit run app.py

Pages live in views/. Code they share lives in common.py.
"""
import streamlit as st

st.set_page_config(page_title="Our Carbon Footprint", page_icon="assets/globe.png",
                   layout="wide")

home = st.Page("views/home.py", title="Home", default=True)
leaderboard = st.Page("views/leaderboard.py", title="Leaderboard", url_path="leaderboard")
articles = st.Page("views/articles.py", title="Articles", url_path="articles")
forum = st.Page("views/forum.py", title="Community", url_path="community")
# No menu entry: you reach it by clicking a country. Address: /country?iso=USA
country = st.Page("views/country.py", title="Country", url_path="country")

# position="hidden": we draw our own menu below, because Streamlit's built-in
# menu only allows emoji or its stock icons, not our drawn ones
page = st.navigation([home, leaderboard, articles, forum, country], position="hidden")

st.logo("assets/logo_wordmark.png", icon_image="assets/globe.png", size="large")
with st.sidebar:
    for p, icon in [(home, "globe"), (leaderboard, "podium"),
                    (articles, "newspaper"), (forum, "chat")]:
        icon_col, link_col = st.columns([1, 4], vertical_alignment="center")
        icon_col.image(f"assets/{icon}.svg", width=34)
        link_col.page_link(p, label=p.title)

page.run()
