#!/usr/bin/env python3
"""Rebuild assets/data.js from the upstream free-for.dev README.

Usage: python scripts/build_data.py [path/to/local/README.md]
No third-party dependencies.
"""
import datetime, html, json, pathlib, re, sys, urllib.request
from urllib.parse import urlparse

SRC = "https://raw.githubusercontent.com/ripienaar/free-for-dev/master/README.md"
OUT = pathlib.Path(__file__).resolve().parent.parent / "assets" / "data.js"

if len(sys.argv) > 1:
    text = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8")
else:
    with urllib.request.urlopen(SRC, timeout=60) as r:
        text = r.read().decode("utf-8")

ENTRY = re.compile(r'^(\s*)[\*\-]\s+\[([^\]]+)\]\((https?://[^)\s]+)\)\s*(?:[-–:]\s*(.*))?$')

def md(s):
    s = html.escape(s or "", quote=False)
    s = re.sub(r'\[([^\]]+)\]\((https?://[^)\s]+)\)', r'<a href="\2" target="_blank" rel="noopener noreferrer">\1</a>', s)
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    return re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', s).strip()

cats, rows, cur, parent, started = [], [], None, "", False
for line in text.split("\n"):
    if line.startswith("## "):
        title = line[3:].strip()
        started = started or title == "Major Cloud Providers"
        if started:
            cats.append(title); cur = len(cats) - 1; parent = ""
        continue
    m = ENTRY.match(line) if started and cur is not None else None
    if not m:
        continue
    indent, name, url, desc = len(m.group(1)), m.group(2).strip(), m.group(3), m.group(4)
    host = urlparse(url).netloc.lower().removeprefix("www.")
    if indent >= 4 and parent:
        rows.append([name, url, host, md(desc), cur, parent])
    else:
        rows.append([name, url, host, md(desc), cur, ""])
        parent = name

# Entries that act as group headers (e.g. cloud providers) are dropped; their children carry the group name.
groups = {(r[5], r[4]) for r in rows if r[5]}
rows = [r for r in rows if not (r[5] == "" and (r[0], r[4]) in groups)]

data = json.dumps({"u": datetime.date.today().isoformat(), "c": cats, "e": rows},
                  ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
OUT.write_text("window.F4D=" + data + ";\n", encoding="utf-8")
print(f"{len(rows)} services in {len(cats)} categories -> {OUT}")
