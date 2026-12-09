"""Articles: every Markdown file in articles/ becomes an article.

To add one, create articles/04-anything.md with:
    # Title on the first line
    > A one-line summary on the second
    ...then the article in Markdown.
Files are listed in filename order, so number them.
"""
from pathlib import Path

import streamlit as st

from common import add_style, page_header

add_style()


@st.cache_data
def load_articles():
    out = {}
    for path in sorted(Path("articles").glob("*.md")):
        lines = path.read_text().splitlines()
        title = lines[0].lstrip("# ").strip()
        summary = lines[1].lstrip("> ").strip() if len(lines) > 1 else ""
        body = "\n".join(lines[2:])
        out[path.stem] = {"title": title, "summary": summary, "body": body}
    return out


articles = load_articles()
slug = st.query_params.get("a")            # /articles?a=01-six-sources opens one

# ---------- One article ----------
if slug in articles:
    a = articles[slug]
    if st.button("← All articles"):
        del st.query_params["a"]
        st.rerun()
    st.title(a["title"])
    st.markdown(f'<p class="subtitle">{a["summary"]}</p>', unsafe_allow_html=True)
    st.markdown(a["body"])
    st.stop()

# ---------- The list ----------
page_header("newspaper", "Articles",
            "Short reads on where emissions come from and how to read the numbers.")

for slug, a in articles.items():
    with st.container(border=True):
        st.subheader(a["title"])
        st.write(a["summary"])
        if st.button("Read →", key=f"read_{slug}"):
            st.query_params["a"] = slug       # put it in the URL: shareable
            st.rerun()
