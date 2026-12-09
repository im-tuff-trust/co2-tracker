"""Community forum: anyone can post and reply. Stored by forum_db.py."""
import time
from datetime import datetime

import streamlit as st

import forum_db
from common import add_style, page_header

add_style()

MAX_NAME, MAX_TITLE, MAX_BODY = 40, 120, 5000
COOLDOWN = 30          # seconds between posts from the same browser tab (slows spam)

page_header("chat", "Community", "Ask questions, share ideas, discuss the data. Be kind.")


def too_soon():
    """True if this visitor posted less than COOLDOWN seconds ago."""
    wait = COOLDOWN - (time.time() - st.session_state.get("last_post", 0))
    if wait > 0:
        st.warning(f"Please wait {wait:.0f} s before posting again.")
        return True
    return False


def when(iso_time):
    return datetime.fromisoformat(iso_time).strftime("%d %b %Y, %H:%M UTC")


# ---------- New post ----------
# st.form groups inputs: nothing happens until "Post" is pressed,
# and clear_on_submit empties the boxes afterwards
with st.expander("Write a new post"):
    with st.form("new_post", clear_on_submit=True):
        name = st.text_input("Your name", max_chars=MAX_NAME, placeholder="Anonymous")
        title = st.text_input("Title", max_chars=MAX_TITLE)
        body = st.text_area("Message", max_chars=MAX_BODY, height=150)
        if st.form_submit_button("Post", type="primary"):
            if not title.strip() or not body.strip():
                st.error("A post needs a title and a message.")
            elif not too_soon():
                forum_db.add_post(name.strip() or "Anonymous", title.strip(), body.strip())
                st.session_state.last_post = time.time()
                st.success("Posted!")

# ---------- All posts ----------
posts = forum_db.list_posts()
if not posts:
    st.info("No posts yet. Be the first!")

for post in posts:
    with st.container(border=True):
        st.subheader(post["title"])
        st.caption(f"{post['author']} · {when(post['created_at'])}")
        # st.markdown never runs HTML from users (unsafe_allow_html is off),
        # so a post can't inject scripts into the page
        st.markdown(post["body"])

        with st.expander(f"{post['n_replies']} "
                         f"{'reply' if post['n_replies'] == 1 else 'replies'}"):
            for r in forum_db.list_replies(post["id"]):
                st.markdown(f"**{r['author']}** · {when(r['created_at'])}")
                st.markdown(r["body"])
                st.divider()
            with st.form(f"reply_{post['id']}", clear_on_submit=True):
                r_name = st.text_input("Your name", max_chars=MAX_NAME,
                                       placeholder="Anonymous", key=f"rn_{post['id']}")
                r_body = st.text_area("Reply", max_chars=MAX_BODY, key=f"rb_{post['id']}")
                if st.form_submit_button("Reply"):
                    if not r_body.strip():
                        st.error("Write something first.")
                    elif not too_soon():
                        forum_db.add_reply(post["id"], r_name.strip() or "Anonymous",
                                           r_body.strip())
                        st.session_state.last_post = time.time()
                        st.rerun()
