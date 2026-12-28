"""Builds docs/guide.html, a one-file copy of README.md with its pictures inside: python3 scripts/build-guide.py

Needs Node.js: Markdown is converted by the `marked` package through npx.
"""
import base64
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPO = "https://github.com/moi0dodyr/figma-flow-kit"
CSS = """body{font:16px/1.6 -apple-system,"Segoe UI",sans-serif;color:#1c2024;max-width:820px;margin:0 auto;
padding:40px 24px 80px;background:#fff}h1{font-size:32px;line-height:1.25}h2{margin-top:48px;
border-bottom:1px solid #e3e6ea;padding-bottom:8px}h3{margin-top:32px}img{max-width:100%;
border:1px solid #e3e6ea;border-radius:8px}.t{overflow-x:auto}table{border-collapse:collapse;width:100%}
td,th{border:1px solid #e3e6ea;padding:8px 12px;text-align:left;vertical-align:top}th{background:#f6f7f9}
pre{background:#f6f7f9;padding:14px;border-radius:8px;overflow-x:auto;font-size:14px}
code{font-family:ui-monospace,Menlo,monospace;font-size:.88em;background:#f6f7f9;border-radius:4px;
padding:1px 4px;overflow-wrap:anywhere}pre code{padding:0;overflow-wrap:normal}
pre code.language-bash{white-space:pre-wrap}blockquote{margin:16px 0;padding:10px 16px;background:#eef6f1;border-left:3px solid #1e6b45;border-radius:4px}
blockquote p{margin:0}a{color:#1a6b45}"""


def picture(m):
    data = base64.b64encode((ROOT / m[1]).read_bytes()).decode()
    return f'src="data:image/png;base64,{data}"'


def heading(m):
    text = re.sub("<[^>]+>", "", m[2]).lower()
    anchor = re.sub(r"[^\w\- ]", "", text).strip().replace(" ", "-")
    return f'<h{m[1]} id="{anchor}">{m[2]}</h{m[1]}>'


body = subprocess.run(["npx", "-y", "marked", "--gfm", "-i", str(ROOT / "README.md")],
                      check=True, capture_output=True, text=True).stdout
body = re.sub(r'src="(docs/images/[^"]+)"', picture, body)
body = re.sub(r"<h([1-3])>(.*?)</h\1>", heading, body)
body = re.sub(r'href="((?:docs|examples)/[^"]*)"', rf'href="{REPO}/tree/main/\1"', body)
body = body.replace("<table>", '<div class="t"><table>').replace("</table>", "</table></div>")
(ROOT / "docs/guide.html").write_text(
    '<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">'
    f"<title>Дизайн флоу с Claude: гайд</title><style>{CSS}</style></head><body>{body}</body></html>")
