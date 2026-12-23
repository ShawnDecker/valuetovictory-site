"""Snapshot every rendered page (home, about, books, coaching, business, memberships, shop) so search engines and AI crawlers can read it.

AI crawlers (GPTBot, ClaudeBot, PerplexityBot) do not run JavaScript, so the
React homepage looked empty to them (~1,100 characters). This script renders the
page in headless Chrome, takes the HTML inside <div id="root">, and saves it to
prerender/home.html. scripts/inject-prerender.mjs then puts it into dist/index.html
at build time. React's createRoot() replaces it on load, so visitors see the same page.

It also writes public/llms-full.txt (llms.txt + the homepage's visible text).

RERUN THIS AFTER ANY HOMEPAGE CHANGE, or bots keep reading the old text:
    npm run build
    npx vite preview --port 4317 --strictPort      (leave running)
    python scripts/snapshot_home.py                 (default URL http://localhost:4317/)
    npm run build                                   (re-inject), then deploy
"""
import os
import re
import subprocess
import sys
from html.parser import HTMLParser

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(HERE)
CHROME_PATHS = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
]
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta",
        "source", "track", "wbr"}


def render(url):
    chrome = next((p for p in CHROME_PATHS if os.path.exists(p)), None)
    if not chrome:
        sys.exit("Chrome not found")
    out = subprocess.run(
        [chrome, "--headless=new", "--disable-gpu", "--virtual-time-budget=6000",
         "--dump-dom", url],
        capture_output=True, timeout=120)
    return out.stdout.decode("utf8", "replace")


def root_inner(html):
    m0 = re.search(r'<div id="root"[^>]*>', html)
    if not m0:
        sys.exit("no <div id=root> in rendered page")
    i, depth = m0.end(), 1
    for m in re.finditer(r'<(/?)([a-zA-Z][a-zA-Z0-9-]*)([^>]*)>', html[i:]):
        closing, tag, rest = m.group(1), m.group(2).lower(), m.group(3)
        if tag in VOID or rest.rstrip().endswith("/") or tag != "div":
            continue
        depth += -1 if closing else 1
        if depth == 0:
            return html[i:i + m.start()]
    sys.exit("could not find the end of #root")


class Text(HTMLParser):
    BLOCK = {"p", "h1", "h2", "h3", "h4", "li", "div", "section", "br", "a", "button"}

    def __init__(self):
        super().__init__()
        self.out, self.skip = [], 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "svg"):
            self.skip += 1
        elif tag in self.BLOCK:
            self.out.append("\n")

    def handle_endtag(self, tag):
        if tag in ("script", "style", "svg") and self.skip:
            self.skip -= 1

    def handle_data(self, data):
        if not self.skip:
            self.out.append(data)


PAGES = [("home", ""), ("books", "books/"), ("coaching", "coaching/"),
         ("business", "business/"), ("memberships", "memberships/"),
         ("shop", "shop/")]


def visible_text(inner):
    t = Text()
    t.feed(inner)
    lines = [re.sub(r"[ \t]+", " ", ln).strip() for ln in "".join(t.out).split("\n")]
    text, prev = [], None
    for ln in lines:
        if ln and ln != prev:
            text.append(ln)
        prev = ln
    return text


def main():
    base = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4317/"
    os.makedirs(os.path.join(APP, "prerender"), exist_ok=True)
    with open(os.path.join(APP, "public", "llms.txt"), encoding="utf8") as f:
        full = f.read().rstrip() + "\n"
    for page, path in PAGES:
        inner = root_inner(render(base + path))
        inner = re.sub(r' code-path="[^"]*"', "", inner)  # dev inspector attributes
        if len(inner) < 5000:
            sys.exit(f"{page}: snapshot looks too small ({len(inner)} bytes) - page did not render?")
        with open(os.path.join(APP, "prerender", f"{page}.html"), "w", encoding="utf8") as f:
            f.write(inner)
        url = "https://valuetovictory.com/" + path.rstrip("/")
        full += f"\n## Full text of {url}\n\n" + "\n".join(visible_text(inner)) + "\n"
        print(f"prerender/{page}.html {len(inner)} bytes")
    with open(os.path.join(APP, "public", "llms-full.txt"), "w", encoding="utf8") as f:
        f.write(full)
    print(f"llms-full.txt {len(full)} chars")


if __name__ == "__main__":
    main()
