"""Build the weekly local news recap pages for valuetovictory.com/local/.

Source of truth: frontend-app/scripts/local-news/posts.json (areas + posts).
Writes static pages into frontend-app/public/local/ and refreshes the
<!-- local:start --> ... <!-- local:end --> block in public/sitemap.xml.

Run from anywhere:  python frontend-app/scripts/local-news/build_local.py
"""
import datetime as dt
import html
import json
import pathlib
import re
import shutil

HERE = pathlib.Path(__file__).resolve().parent
APP = HERE.parent.parent  # frontend-app
PUBLIC = APP / "public"
OUT = PUBLIC / "local"
SITE = "https://valuetovictory.com"
ASSESS = "https://assessment.valuetovictory.com"

e = lambda s: html.escape(str(s), quote=True)


def utm(url, area, content):
    sep = "&" if "?" in url else "?"
    return f"{url}{sep}utm_source=valuetovictory&utm_medium=web&utm_campaign=local-news&utm_content={area}_{content}"


def nice(d):
    d = dt.date.fromisoformat(d)
    return f"{d:%b} {d.day}, {d.year}"


CSS = """
:root{--navy:#0a1322;--navy-2:#13233d;--gold:#f2b636;--gold-soft:#f8e2ad;--ink:#101521;--muted:#4f5664;--line:#e7e2d6;--bg:#f7f4ec;--card:#fff}
*{box-sizing:border-box}html,body{margin:0}
body{background:var(--bg);color:var(--ink);font:17px/1.65 'Inter',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:#8a5a00}
.hero{color:#fff;padding:40px 20px 44px;text-align:center;position:relative;background:radial-gradient(120% 70% at 50% 0%,rgba(242,182,54,.20) 0%,rgba(242,182,54,0) 60%),linear-gradient(180deg,var(--navy-2) 0%,var(--navy) 100%)}
.hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:linear-gradient(90deg,transparent,var(--gold) 20%,var(--gold) 80%,transparent)}
.brand{display:inline-flex;align-items:center;gap:10px;color:#fff;text-decoration:none}
.brand img{width:30px;height:auto}
.brand span{font:800 13px/1 'Montserrat',sans-serif;letter-spacing:.22em;text-transform:uppercase;color:var(--gold-soft)}
.kicker{margin:22px 0 0;font:700 13px/1 'Montserrat',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gold)}
h1{font:800 clamp(26px,4.6vw,40px)/1.15 'Montserrat',sans-serif;margin:12px auto 8px;max-width:820px}
.sub{font:italic 600 20px/1.35 'Cormorant Garamond',Georgia,serif;color:var(--gold-soft);margin:0 auto;max-width:700px}
main{max-width:820px;margin:0 auto;padding:32px 20px 24px}
nav.crumbs{font-size:14px;color:var(--muted);margin-bottom:18px}
h2{font:800 22px/1.25 'Montserrat',sans-serif;margin:36px 0 12px}
h3{font:700 17px/1.35 'Montserrat',sans-serif;margin:0 0 4px}
.story{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin:12px 0}
.story h3 a{color:var(--ink);text-decoration:none}.story h3 a:hover{text-decoration:underline}
.meta{font-size:14px;color:var(--muted);margin:0 0 6px}
.story p{margin:0;color:var(--muted);font-size:16px}
.take{background:#fff8e6;border:1px solid var(--gold-soft);border-left:4px solid var(--gold);border-radius:12px;padding:16px 18px;margin:20px 0}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px;text-decoration:none;color:var(--ink);display:block}
.card p{margin:4px 0 0;color:var(--muted);font-size:15px}
.list a{display:block;padding:10px 0;border-bottom:1px solid var(--line);text-decoration:none;color:var(--ink)}
.list a span{color:var(--muted);font-size:14px;display:block}
.cta{background:var(--navy);color:#fff;border-radius:16px;padding:24px;margin:36px 0 10px;text-align:center}
.cta h2{color:#fff;margin:0 0 6px}.cta p{color:#c9d1de;margin:0 0 14px}
.btn{display:inline-block;background:var(--gold);color:var(--navy);font:700 15px/1 'Montserrat',sans-serif;padding:14px 20px;border-radius:10px;text-decoration:none;margin:6px 6px 0}
.btn.ghost{background:transparent;color:#fff;border:2px solid var(--gold-soft)}
.pager{display:flex;justify-content:space-between;gap:12px;margin:24px 0;font-size:15px}
.note{font-size:14px;color:var(--muted)}
footer{text-align:center;color:var(--muted);font-size:14px;padding:26px 20px 40px}
"""


def page(title, desc, canon, body_hero, body_main, ld):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#0a1322" />
<title>{e(title)}</title>
<link rel="canonical" href="{e(canon)}" />
<meta name="description" content="{e(desc)}" />
<meta name="robots" content="index, follow" />
<meta name="geo.region" content="US-VA" />
<link rel="icon" href="/favicon.ico" sizes="48x48" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<meta property="og:type" content="article" />
<meta property="og:title" content="{e(title)}" />
<meta property="og:description" content="{e(desc)}" />
<meta property="og:url" content="{e(canon)}" />
<meta property="og:image" content="{SITE}/og-roanoke-v2.jpg" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="{SITE}/og-roanoke-v2.jpg" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@700;800&family=Cormorant+Garamond:ital,wght@1,600&display=swap" rel="stylesheet" />
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>{CSS}</style>
<script src="/js/vtv-tracking.js" defer></script>
</head>
<body>
<header class="hero">
<a class="brand" href="/"><img src="/brand/vtv-crest-gold.png" alt="Value to Victory crest" width="30" height="34" /><span>Value to Victory</span></a>
{body_hero}
</header>
<main>
{body_main}
</main>
<footer>Value to Victory · Vinton, Virginia · <a href="/">valuetovictory.com</a> · <a href="/local/">Local news recaps</a> · <a href="/roanoke/">Roanoke Valley</a></footer>
</body>
</html>
"""


def cta(area):
    return f"""<section class="cta">
<h2>Run a business around here?</h2>
<p>Shawn E. Decker helps local owners with coaching, AI tools and websites that bring in work. Start free.</p>
<a class="btn" href="{e(utm(ASSESS + '/', area, 'assessment'))}">Take the free assessment</a>
<a class="btn ghost" href="{e(utm(ASSESS + '/daily', area, 'newsletter'))}">Get the free Daily Newsletter</a>
<p class="note" style="margin-top:14px"><a style="color:#f8e2ad" href="/coaching">Coaching</a> · <a style="color:#f8e2ad" href="/business">AI, video and websites for business</a></p>
</section>"""


def main():
    data = json.loads((HERE / "posts.json").read_text(encoding="utf-8"))
    areas = data["areas"]
    posts = sorted(data["posts"], key=lambda p: p["week_start"])
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)
    urls = []

    by_area = {a: [p for p in posts if p["area"] == a] for a in areas}

    for slug, a in areas.items():
        plist = by_area[slug]
        for i, p in enumerate(plist):
            ws, we = p["week_start"], p["week_end"]
            canon = f"{SITE}/local/{slug}/{ws}/"
            title = f"{a['name']} news recap: week of {nice(ws)} | Value to Victory"
            desc = p["intro"][:155].rsplit(" ", 1)[0] + "…" if len(p["intro"]) > 158 else p["intro"]
            stories = "\n".join(
                f"""<article class="story"><h3><a href="{e(s['url'])}" rel="noopener" target="_blank">{e(s['headline'])}</a></h3>
<p class="meta">{e(s['outlet'])} · {nice(s['date'])}</p>{f'<p>{e(s["note"])}</p>' if s.get('note') else ''}</article>"""
                for s in p["stories"]
            )
            prev = plist[i - 1] if i > 0 else None
            nxt = plist[i + 1] if i + 1 < len(plist) else None
            pager = '<div class="pager">' + (
                f'<a href="/local/{slug}/{prev["week_start"]}/">← Week of {nice(prev["week_start"])}</a>' if prev else "<span></span>"
            ) + (f'<a href="/local/{slug}/{nxt["week_start"]}/">Week of {nice(nxt["week_start"])} →</a>' if nxt else "<span></span>") + "</div>"
            hero = f"""<p class="kicker">Weekly local recap</p>
<h1>{e(a['name'])}: week of {nice(ws)}</h1>
<p class="sub">{nice(ws)} to {nice(we)}</p>"""
            mainb = f"""<nav class="crumbs"><a href="/local/">Local news</a> › <a href="/local/{slug}/">{e(a['name'])}</a> › Week of {nice(ws)}</nav>
<p>{e(p['intro'])}</p>
<h2>The stories</h2>
{stories}
<div class="take"><h3>What it means for local business</h3><p style="margin:6px 0 0">{e(p['takeaway'])}</p></div>
<p class="note">Each story links to the outlet that reported it. Headlines are theirs; the summaries and notes here are ours.</p>
{pager}
{cta(slug)}"""
            ld = {
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "BlogPosting",
                        "headline": f"{a['name']} news recap: week of {nice(ws)}",
                        "datePublished": p.get("published", we),
                        "dateModified": p.get("published", we),
                        "author": {"@type": "Person", "name": "Shawn E. Decker", "url": SITE + "/"},
                        "publisher": {"@type": "Organization", "name": "Value to Victory", "logo": {"@type": "ImageObject", "url": SITE + "/brand/vtv-crest-gold.png"}},
                        "mainEntityOfPage": canon,
                        "about": [{"@type": "Place", "name": n} for n in a["places"]],
                        "citation": [s["url"] for s in p["stories"]],
                    },
                    {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            {"@type": "ListItem", "position": 1, "name": "Local news", "item": SITE + "/local/"},
                            {"@type": "ListItem", "position": 2, "name": a["name"], "item": f"{SITE}/local/{slug}/"},
                            {"@type": "ListItem", "position": 3, "name": f"Week of {nice(ws)}", "item": canon},
                        ],
                    },
                ],
            }
            d = OUT / slug / ws
            d.mkdir(parents=True)
            (d / "index.html").write_text(page(title, desc, canon, hero, mainb, ld), encoding="utf-8")
            urls.append((canon, p.get("published", we), "yearly", "0.5"))

        # area archive
        canon = f"{SITE}/local/{slug}/"
        items = "\n".join(
            f'<a href="/local/{slug}/{p["week_start"]}/"><strong>Week of {nice(p["week_start"])}</strong><span>{e(p["stories"][0]["headline"])}{" and more" if len(p["stories"]) > 1 else ""}</span></a>'
            for p in reversed(plist)
        )
        hero = f"""<p class="kicker">Weekly local recap</p><h1>{e(a['name'])} news, week by week</h1><p class="sub">{e(a['blurb'])}</p>"""
        mainb = f"""<nav class="crumbs"><a href="/local/">Local news</a> › {e(a['name'])}</nav>
<p>Every week we round up what local outlets reported about {e(a['name'])}: {e(', '.join(a['places']))}. Each recap links to the original stories, plus a short note on what it means for people running a business here.</p>
<div class="list">{items}</div>
{cta(slug)}"""
        ld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": f"{a['name']} weekly news recap", "url": canon,
              "about": [{"@type": "Place", "name": n} for n in a["places"]],
              "publisher": {"@type": "Organization", "name": "Value to Victory", "url": SITE + "/"}}
        (OUT / slug).mkdir(exist_ok=True)
        (OUT / slug / "index.html").write_text(
            page(f"{a['name']} weekly news recap | Value to Victory", f"Weekly roundup of local news for {a['name']} ({', '.join(a['places'][:4])}), with links to every original story.", canon, hero, mainb, ld),
            encoding="utf-8")
        latest = plist[-1]["published"] if plist and plist[-1].get("published") else (plist[-1]["week_end"] if plist else "")
        urls.append((canon, latest, "weekly", "0.6"))

    # hub
    cards = "\n".join(
        f'<a class="card" href="/local/{slug}/"><h3>{e(a["name"])}</h3><p>{e(a["blurb"])}</p><p><strong>Latest:</strong> week of {nice(by_area[slug][-1]["week_start"])}</p></a>'
        for slug, a in areas.items() if by_area[slug]
    )
    hero = """<p class="kicker">Roanoke Valley and beyond</p><h1>Local news, recapped every week</h1><p class="sub">The week's stories from around Roanoke, Franklin County, Bedford, Botetourt, Salem and Vinton, in one place.</p>"""
    mainb = f"""<p>Value to Victory is a Vinton, Virginia company. Every week we read what local outlets reported in the areas we serve and put the best of it in one short recap, with a link to every original story. Pick your area:</p>
<div class="grid">{cards}</div>
<h2>Who we are</h2>
<p>Shawn E. Decker runs Value to Victory from Vinton: one-on-one <a href="/coaching">coaching</a>, plus <a href="/business">AI tools, video and websites</a> for small businesses across the Roanoke Valley, Franklin County and Smith Mountain Lake. See <a href="/roanoke/">what we do for the Roanoke Valley</a>.</p>
{cta('hub')}"""
    ld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": "Local news recaps", "url": SITE + "/local/",
          "publisher": {"@type": "Organization", "name": "Value to Victory", "url": SITE + "/"}}
    (OUT / "index.html").write_text(page("Weekly local news recaps for the Roanoke Valley | Value to Victory",
        "Weekly recaps of local news for Roanoke, Franklin County, Smith Mountain Lake, Bedford, Botetourt, Salem and Vinton, Virginia, with links to every original story.",
        SITE + "/local/", hero, mainb, ld), encoding="utf-8")
    newest = max((p.get("published", p["week_end"]) for p in posts), default="")
    urls.insert(0, (SITE + "/local/", newest, "weekly", "0.7"))

    # sitemap block
    sm = PUBLIC / "sitemap.xml"
    s = sm.read_text(encoding="utf-8")
    s = re.sub(r"\s*<!-- local:start -->.*?<!-- local:end -->", "", s, flags=re.S)
    block = "\n  <!-- local:start -->\n" + "\n".join(
        f"  <url><loc>{u}</loc><lastmod>{m}</lastmod><changefreq>{c}</changefreq><priority>{pr}</priority></url>" for u, m, c, pr in urls
    ) + "\n  <!-- local:end -->"
    s = s.replace("\n</urlset>", block + "\n</urlset>")
    sm.write_text(s, encoding="utf-8")
    print(f"built {len(posts)} posts, {len(areas)} areas, {len(urls)} sitemap urls")


if __name__ == "__main__":
    main()
