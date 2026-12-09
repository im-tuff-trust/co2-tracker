"""The forum's storage: a SQLite database file (data/forum.db).

SQLite is a whole database in one file, built into Python. Every visitor's
app reads and writes the same file, so everyone sees the same posts.

Always pass values with ? placeholders, never by building the SQL string
yourself: that stops "SQL injection" (someone typing SQL into a post).
"""
import sqlite3
from datetime import datetime, timezone

DB_PATH = "data/forum.db"


def connect():
    con = sqlite3.connect(DB_PATH)
    con.row_factory = sqlite3.Row          # rows behave like dicts: row["title"]
    con.executescript("""
        CREATE TABLE IF NOT EXISTS posts (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            author     TEXT NOT NULL,
            title      TEXT NOT NULL,
            body       TEXT NOT NULL,
            created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS replies (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            post_id    INTEGER NOT NULL REFERENCES posts(id),
            author     TEXT NOT NULL,
            body       TEXT NOT NULL,
            created_at TEXT NOT NULL
        );
    """)
    return con


def _now():
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def add_post(author, title, body):
    with connect() as con:
        con.execute("INSERT INTO posts (author, title, body, created_at) VALUES (?, ?, ?, ?)",
                    (author, title, body, _now()))


def add_reply(post_id, author, body):
    with connect() as con:
        con.execute("INSERT INTO replies (post_id, author, body, created_at) VALUES (?, ?, ?, ?)",
                    (post_id, author, body, _now()))


def list_posts():
    """Newest first, with how many replies each has."""
    with connect() as con:
        return con.execute("""
            SELECT p.*, COUNT(r.id) AS n_replies
            FROM posts p LEFT JOIN replies r ON r.post_id = p.id
            GROUP BY p.id ORDER BY p.id DESC
        """).fetchall()


def list_replies(post_id):
    with connect() as con:
        return con.execute("SELECT * FROM replies WHERE post_id = ? ORDER BY id",
                           (post_id,)).fetchall()
