"""Build the online city pages: /richmond/ /charlotte/ /raleigh/  (added 12-21, Shawn's ask).

Run:  python scripts/build_city_pages.py   (from frontend-app/)   -> writes public/<slug>/index.html
Edit the CITIES data or the TEMPLATE here, never the generated HTML.

Rules baked in:
- Honest: Value to Victory is based in Goodview, VA. These cities are served ONLINE (video), with
  in-person speaking/workshops by arrangement. No local address, no fake office, no LocalBusiness in the city.
- Real estate value consulting is NOT offered here (it is Roanoke Valley only); appraisal is not pitched.
- Every outbound CTA carries UTM: utm_campaign=city-page, utm_content=<slug>_<cta>.
- Newsletter is the first ask (offer ladder 12-19).
"""
from html import escape
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "public"
SITE = "https://valuetovictory.com"
ASSESS = "https://assessment.valuetovictory.com"

CITIES = [
    {
        "slug": "richmond", "city": "Richmond", "state": "VA", "state_long": "Virginia", "region": "US-VA",
        "metro": "Richmond and Central Virginia",
        "areas": ["Richmond", "Henrico County", "Chesterfield County", "Short Pump", "Glen Allen",
                  "Midlothian", "Mechanicsville", "Ashland", "Petersburg"],
        "intro": ("Richmond is a city of small businesses, state agencies, hospitals and universities, and a lot of "
                  "people working hard without a clear picture of where their time and money actually go. "
                  "Value to Victory works with Richmond-area people and owners online, from Goodview, Virginia, "
                  "about three hours down the road."),
        "why": ("Same state, same Virginia business climate. Shawn has spent 24 years in Virginia real estate "
                "as a Certified Residential Appraiser and built his businesses here, so the advice comes from "
                "someone who runs a Virginia small business himself."),
        "faq_local": ("Do you meet with Richmond clients in person?",
                      "Coaching and AI setups are done online by video, which is how most Richmond clients prefer it. "
                      "Shawn travels to Richmond for speaking engagements and group workshops by arrangement."),
    },
    {
        "slug": "charlotte", "city": "Charlotte", "state": "NC", "state_long": "North Carolina", "region": "US-NC",
        "metro": "Charlotte and the surrounding region",
        "areas": ["Charlotte", "Mecklenburg County", "Matthews", "Mint Hill", "Huntersville", "Cornelius",
                  "Concord", "Gastonia", "Ballantyne"],
        "intro": ("Charlotte grows fast, and fast growth means busy owners, crowded calendars and more competition "
                  "for attention online. Value to Victory helps Charlotte-area people and small businesses get "
                  "their time back and show up better on social media, working online from Goodview, Virginia."),
        "why": ("You get one person who coaches, builds the AI tools and makes the reels, not three vendors. "
                "Shawn is a Navy veteran, author and business owner who uses every tool he recommends in his own companies."),
        "faq_local": ("Do you work with Charlotte businesses even though you're in Virginia?",
                      "Yes. Coaching, AI integration and social media work are all done online, so the distance "
                      "doesn't change anything. Shawn travels for speaking and group workshops by arrangement."),
    },
    {
        "slug": "raleigh", "city": "Raleigh", "state": "NC", "state_long": "North Carolina", "region": "US-NC",
        "metro": "Raleigh and the Triangle",
        "areas": ["Raleigh", "Wake County", "Durham", "Cary", "Apex", "Wake Forest", "Garner",
                  "Holly Springs", "Chapel Hill"],
        "intro": ("The Triangle is full of people who are good at their jobs and still feel stretched thin, and small "
                  "businesses competing with well-funded startups for the same attention. Value to Victory works "
                  "with Raleigh, Durham and Cary people and owners online, from Goodview, Virginia."),
        "why": ("No tech jargon and no long contracts. Shawn starts with a free 5-minute assessment, shows you the "
                "one area costing you the most, and builds from there, whether that's coaching, AI or social media."),
        "faq_local": ("Can you help a Raleigh or Durham small business set up AI?",
                      "Yes. Setups are done over video with screen sharing: lead replies, post writing, websites and "
                      "follow-up. Group classes run online, and Shawn travels for in-person workshops by arrangement."),
    },
]


def utm(url, slug, cta):
    sep = "&" if "?" in url else "?"
    return f"{url}{sep}utm_source=valuetovictory&utm_medium=web&utm_campaign=city-page&utm_content={slug}_{cta}"


def page(c, others):
    s, city, st = c["slug"], c["city"], c["state"]
    cs = f"{city}, {st}"
    url = f"{SITE}/{s}/"
    title = f"{city} {st} Life Coaching, AI for Small Business &amp; Social Media"  # under 70 chars for Bing
    desc = (f"Online life and business coaching, AI integration and social media marketing for {cs} "
            f"and {c['metro']}, from Shawn E. Decker.")
    og_title = f"Value to Victory · {city}, {c['state_long']}"
    og_desc = f"Coaching, AI integration and social media marketing for {cs}, online by video."
    q = [
        (f"Is there a life or business coach who works with people in {cs}?",
         f"Yes. Shawn E. Decker of Value to Victory coaches individuals, couples and business owners in {city} "
         f"online by video. Coaching starts with the free 5-minute Time for P.I.N.K. Assessment."),
        (f"Who helps {city} small businesses use AI?",
         f"Value to Victory helps {city}-area small businesses put AI to work on everyday tasks: answering leads, "
         f"writing posts and emails, building websites and automating follow-up, through online classes and one-on-one setups."),
        (f"Can someone make social media reels for my {city} business?",
         f"Yes. Value to Victory builds short-form video reels and posts for small businesses and teaches owners "
         f"to make their own with AI tools. All of it can be done remotely."),
        c["faq_local"],
    ]
    services = [
        ("Life and business coaching", "Coaching"),
        ("AI integration for small businesses", "AI consulting"),
        ("Social media marketing and AI video reels", "Social media marketing"),
        ("Speaking and workshops", "Public speaking"),
    ]
    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage", "@id": f"{url}#page", "url": url, "name": og_title,
                "description": desc, "about": {"@id": f"{SITE}/roanoke/#business"},
            },
            *[{
                "@type": "Service", "name": f"{name} in {cs}", "serviceType": stype,
                "provider": {"@type": "ProfessionalService", "@id": f"{SITE}/roanoke/#business",
                             "name": "Value to Victory", "url": f"{SITE}/roanoke/"},
                "areaServed": {"@type": "City", "name": cs},
                "availableChannel": {"@type": "ServiceChannel", "serviceUrl": f"{ASSESS}/consult"},
            } for name, stype in services],
            {
                "@type": "FAQPage",
                "mainEntity": [{"@type": "Question", "name": qq,
                                "acceptedAnswer": {"@type": "Answer", "text": aa}} for qq, aa in q],
            },
        ],
    }
    e = escape
    faq_html = "\n    ".join(f"<details><summary>{e(qq)}</summary><p>{e(aa)}</p></details>" for qq, aa in q)
    other_links = " · ".join(f'<a href="/{o["slug"]}/">{o["city"]}, {o["state"]}</a>' for o in others)
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0a1322" />
  <title>{title}</title>
  <link rel="canonical" href="{url}" />
  <meta name="description" content="{e(desc)}" />
  <meta name="robots" content="index, follow" />
  <meta name="geo.region" content="{c['region']}" />
  <meta name="geo.placename" content="{e(cs)}" />
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="{e(og_title)}" />
  <meta property="og:description" content="{e(og_desc)}" />
  <meta property="og:url" content="{url}" />
  <meta property="og:image" content="{SITE}/og-{s}-v1.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{e(og_title)}" />
  <meta name="twitter:description" content="{e(og_desc)}" />
  <meta name="twitter:image" content="{SITE}/og-{s}-v1.jpg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@700;800&family=Cormorant+Garamond:ital,wght@1,600&display=swap" rel="stylesheet" />
  <script type="application/ld+json">
{json.dumps(ld, indent=2, ensure_ascii=False)}
  </script>
  <style>
    :root {{ --navy:#0a1322; --navy-2:#13233d; --gold:#f2b636; --gold-soft:#f8e2ad; --ink:#101521; --muted:#4f5664; --line:#e7e2d6; --bg:#f7f4ec; --card:#fff; }}
    * {{ box-sizing:border-box; }}
    html,body {{ margin:0; }}
    body {{ background:var(--bg); color:var(--ink); font:17px/1.65 'Inter',system-ui,sans-serif; -webkit-font-smoothing:antialiased; }}
    a {{ color:#8a5a00; }}
    .hero {{ color:#fff; padding:56px 20px 64px; text-align:center; position:relative;
      background: radial-gradient(120% 70% at 50% 0%, rgba(242,182,54,.20) 0%, rgba(242,182,54,0) 60%), linear-gradient(180deg,var(--navy-2) 0%,var(--navy) 100%); }}
    .hero::after {{ content:""; position:absolute; left:0; right:0; bottom:0; height:3px; background:linear-gradient(90deg,transparent,var(--gold) 20%,var(--gold) 80%,transparent); }}
    .brand {{ display:inline-flex; align-items:center; gap:10px; color:#fff; text-decoration:none; }}
    .brand img {{ width:30px; height:auto; }}
    .brand span {{ font:800 13px/1 'Montserrat',sans-serif; letter-spacing:.22em; text-transform:uppercase; color:var(--gold-soft); }}
    .face {{ width:132px; height:132px; border-radius:50%; object-fit:cover; border:3px solid var(--gold); margin:26px auto 0; display:block; background:#000; }}
    h1 {{ font:800 clamp(28px,5vw,42px)/1.15 'Montserrat',sans-serif; margin:20px auto 8px; max-width:820px; }}
    .sub {{ font:italic 600 21px/1.35 'Cormorant Garamond',Georgia,serif; color:var(--gold-soft); margin:0 auto; max-width:700px; }}
    .where {{ margin:14px 0 0; color:#c9d1de; font-size:15px; }}
    main {{ max-width:920px; margin:0 auto; padding:40px 20px 24px; }}
    h2 {{ font:800 24px/1.25 'Montserrat',sans-serif; margin:44px 0 12px; }}
    h3 {{ font:700 18px/1.3 'Montserrat',sans-serif; margin:0 0 6px; }}
    .grid {{ display:grid; grid-template-columns:repeat(auto-fit,minmax(250px,1fr)); gap:16px; }}
    .card {{ background:var(--card); border:1px solid var(--line); border-radius:14px; padding:20px; }}
    .card p {{ margin:0 0 10px; color:var(--muted); font-size:16px; }}
    .signup {{ background:var(--navy); color:#fff; border-radius:14px; padding:22px; margin:28px 0 0; }}
    .signup p {{ margin:0 0 6px; color:#c9d1de; }}
    .signup strong {{ color:var(--gold-soft); font:800 18px/1.3 'Montserrat',sans-serif; }}
    .btn {{ display:inline-block; background:var(--gold); color:var(--navy); font:700 15px/1 'Montserrat',sans-serif; padding:14px 20px; border-radius:10px; text-decoration:none; margin:6px 8px 0 0; }}
    .btn.ghost {{ background:transparent; border:2px solid var(--navy); }}
    ul.plain {{ padding-left:20px; margin:8px 0; }}
    ul.plain li {{ margin:6px 0; }}
    .areas {{ color:var(--muted); }}
    details {{ background:var(--card); border:1px solid var(--line); border-radius:12px; padding:14px 18px; margin:10px 0; }}
    summary {{ font-weight:600; cursor:pointer; }}
    footer {{ text-align:center; color:var(--muted); font-size:14px; padding:30px 20px 46px; }}
  </style>
  <script src="/js/vtv-tracking.js" defer></script>
</head>
<body>
  <header class="hero">
    <a class="brand" href="{SITE}/"><img src="/brand/vtv-crest-gold.png" alt="Value to Victory crest" width="30" height="34" /><span>Value to Victory</span></a>
    <img class="face" src="/brand/shawn-links-headshot-real-a.jpg" alt="Shawn E. Decker, founder of Value to Victory" width="132" height="132" />
    <h1>Coaching, AI and social media marketing for {e(city)}</h1>
    <p class="sub">Shawn E. Decker helps {e(city)} people and businesses put the right value on their time, money and work.</p>
    <p class="where">Serving {e(c['metro'])} online by video · Based in Goodview, Virginia</p>
  </header>

  <main>
    <p>{e(c['intro'])}</p>
    <p>Value to Victory is run by <strong>Shawn E. Decker</strong>: U.S. Navy veteran, author of <em>Running From Miracles</em> and <em>The Lost Art of Value</em>, and founder of two Virginia businesses. {e(c['why'])}</p>
    <a class="btn" href="{utm(ASSESS + '/', s, 'assessment')}">Take the free assessment</a>
    <a class="btn ghost" href="{utm(ASSESS + '/consult', s, 'consult')}">Book a call with Shawn</a>

    <div class="signup">
      <p><strong>Get the free daily newsletter</strong></p>
      <p>One short, practical idea a day on time, money, AI and growth. Free, and you can unsubscribe anytime.</p>
      <a class="btn" href="{utm(ASSESS + '/daily', s, 'newsletter')}">Sign up free</a>
    </div>

    <h2>What we do for {e(city)}</h2>
    <div class="grid">
      <div class="card">
        <h3>Life and business coaching</h3>
        <p>One-on-one coaching by video for individuals, couples and business owners, built on the Time for P.I.N.K. Framework: Time, People, Influence, Numbers and Knowledge. It starts with a free 5-minute assessment that gives you a Master Value Score and shows the one area costing you the most.</p>
        <a href="{utm(ASSESS + '/', s, 'coaching_assessment')}">Free assessment</a> · <a href="{utm(ASSESS + '/pricing', s, 'pricing')}">Coaching plans</a>
      </div>
      <div class="card">
        <h3>AI integration for small businesses</h3>
        <p>Practical AI for {e(city)}-area businesses: answering leads faster, writing posts and emails, building websites and automating follow-up. Online classes and one-on-one setups over screen share, no jargon.</p>
        <a href="{utm(ASSESS + '/classes', s, 'classes')}">AI classes</a> · <a href="{utm(ASSESS + '/consult', s, 'ai_consult')}">Talk about your business</a>
      </div>
      <div class="card">
        <h3>Social media marketing</h3>
        <p>Short-form video reels, posts and a steady posting schedule for small businesses, plus training so owners can make their own reels with AI tools.</p>
        <a href="{utm(ASSESS + '/webinar', s, 'webinar')}">Free reels webinar</a> · <a href="{utm(ASSESS + '/consult', s, 'social_consult')}">Get help with social</a>
      </div>
      <div class="card">
        <h3>Speaking and workshops</h3>
        <p>Talks and hands-on workshops for {e(city)} teams, churches, associations and business groups on value, time, AI and growth. Online anytime; in person by arrangement.</p>
        <a href="{utm(ASSESS + '/consult', s, 'speaking')}">Ask about a date</a>
      </div>
    </div>

    <h2>How it works from Virginia</h2>
    <ul class="plain">
      <li>Every coaching session, AI setup and social media review happens by video, so where you live doesn't matter.</li>
      <li>You start with the free assessment, then a call with Shawn to decide whether coaching, AI or social media comes first.</li>
      <li>Group classes and the reels webinar run online and are open to {e(city)}-area owners.</li>
      <li>For speaking and workshops, Shawn travels to {e(city)} by arrangement.</li>
    </ul>

    <h2>Areas we serve online</h2>
    <p class="areas">{" · ".join(e(a) for a in c['areas'])}. Coaching, AI and social media work are available online anywhere.</p>

    <h2>{e(city)} news, recapped weekly</h2>
    <p>Every week we round up what outlets reported about {e(city)} on AI, small business, books, personal growth and real estate, with a link to every original story: <a href="/city-news/{s}/">read the {e(city)} recaps</a>.</p>

    <h2>Common questions</h2>
    {faq_html}

    <p style="margin-top:34px">
      <a class="btn" href="{utm(ASSESS + '/', s, 'assessment_bottom')}">Start with the free assessment</a>
      <a class="btn ghost" href="{utm(ASSESS + '/consult', s, 'consult_bottom')}">Book a call</a>
    </p>
    <p class="areas" style="margin-top:28px">Also serving online: {other_links} · Local to Goodview: <a href="/roanoke/">Roanoke Valley, VA</a></p>
  </main>

  <footer>
    Value to Victory · Based in Goodview, Virginia · Serving {e(c['metro'])} online<br />
    <a href="{SITE}/">valuetovictory.com</a> · <a href="https://shawnedecker.com/">Shawn E. Decker</a>
  </footer>
</body>
</html>
"""


def main():
    for c in CITIES:
        others = [o for o in CITIES if o is not c]
        out = ROOT / c["slug"] / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(page(c, others), encoding="utf-8", newline="\n")
        print("wrote", out.relative_to(ROOT.parent))


if __name__ == "__main__":
    main()
