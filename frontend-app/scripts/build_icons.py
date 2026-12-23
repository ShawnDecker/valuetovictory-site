"""Build the VTV favicon / app-icon / share-image set from the 1024 crest master.

Run:  python scripts/build_icons.py   (from frontend-app/)
Inputs : C:/Zillion/v2v-ai-summit/src/vtv-crest-1024-transparent.png
         C:/Zillion/_brand-assets/shawn-headshots-picked-2026-11-27/AI-5-boardroom-leadership.png
Outputs: public/favicon.ico, favicon-16/32/48.png, favicon.png (192), apple-touch-icon.png (180),
         icon-512.png, icon-maskable-512.png, site.webmanifest, og-links.jpg (1200x630)
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1] / "public"
CREST = Path("C:/Zillion/v2v-ai-summit/src/vtv-crest-1024-transparent.png")
HEADSHOT = Path("C:/Zillion/_brand-assets/shawn-headshots-picked-2026-11-27/AI-5-boardroom-leadership.png")
FONTS = Path("C:/Windows/Fonts")

NAVY_IN = (22, 44, 86)
NAVY_OUT = (6, 12, 26)
GOLD = (222, 184, 98)
GOLD_SOFT = (255, 225, 153)

crest = Image.open(CREST).convert("RGBA")
crest = crest.crop(crest.getbbox())  # 632x962, tall


def radial_bg(size, inner=NAVY_IN, outer=NAVY_OUT, cy=0.42):
    """Navy radial glow, lighter behind the mark."""
    w, h = size if isinstance(size, tuple) else (size, size)
    small = Image.new("RGB", (64, 64))
    px = small.load()
    for y in range(64):
        for x in range(64):
            d = (((x - 32) / 32) ** 2 + ((y - 64 * cy) / 40) ** 2) ** 0.5
            t = min(1.0, d / 1.15)
            px[x, y] = tuple(int(inner[i] + (outer[i] - inner[i]) * t) for i in range(3))
    return small.resize((w, h), Image.BICUBIC)


def ss(n):
    return n * 4  # supersample factor for crisp edges


def app_icon(size, crest_h=0.80, ring=True, rounded=False):
    """Full-bleed square (iOS/Android round it themselves)."""
    S = ss(size)
    bg = radial_bg(S).convert("RGBA")
    if ring:
        d = ImageDraw.Draw(bg)
        inset = int(S * 0.045)
        d.rounded_rectangle([inset, inset, S - inset, S - inset], radius=int(S * 0.19),
                            outline=GOLD + (150,), width=max(2, int(S * 0.008)))
    ch = int(S * crest_h)
    cw = int(crest.width * ch / crest.height)
    c = crest.resize((cw, ch), Image.LANCZOS)
    # soft gold halo behind the crest
    halo = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    hd = ImageDraw.Draw(halo)
    r = int(S * 0.30)
    hd.ellipse([S // 2 - r, int(S * 0.52) - r, S // 2 + r, int(S * 0.52) + r], fill=GOLD + (70,))
    halo = halo.filter(ImageFilter.GaussianBlur(S * 0.09))
    bg = Image.alpha_composite(bg, halo)
    # drop shadow
    sh = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    a = c.split()[3].point(lambda v: int(v * 0.55))
    sh.paste((0, 0, 0, 255), ((S - cw) // 2, (S - ch) // 2 + int(S * 0.02)), a)
    sh = sh.filter(ImageFilter.GaussianBlur(S * 0.02))
    bg = Image.alpha_composite(bg, sh)
    bg.alpha_composite(c, ((S - cw) // 2, (S - ch) // 2))
    out = bg.resize((size, size), Image.LANCZOS)
    if rounded:
        m = Image.new("L", (S, S), 0)
        ImageDraw.Draw(m).rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=255)
        out.putalpha(m.resize((size, size), Image.LANCZOS))
    return out


def tiny_icon(size):
    """16-48px: the crest is mush at this size, so use a bold gold VV monogram on a navy tile."""
    S = ss(size)
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=NAVY_IN + (255,))
    bw = max(4, int(S * 0.06))
    d.rounded_rectangle([bw // 2, bw // 2, S - 1 - bw // 2, S - 1 - bw // 2], radius=int(S * 0.20),
                        outline=GOLD + (255,), width=bw)
    # two separate V strokes with a silver sword between them (echoes the crest)
    def v(cx, top, bot, half, thick):
        return [(cx - half, top), (cx - half + thick, top), (cx, bot - thick * 1.35),
                (cx + half - thick, top), (cx + half, top), (cx, bot)]
    top, bot = S * 0.27, S * 0.74
    half, thick = S * 0.155, S * 0.10
    d.polygon(v(S * 0.315, top, bot, half, thick), fill=GOLD_SOFT + (255,))
    d.polygon(v(S * 0.685, top, bot, half, thick), fill=GOLD_SOFT + (255,))
    sw = max(2, int(S * 0.05))
    d.rectangle([S // 2 - sw // 2, int(S * 0.17), S // 2 + sw // 2, int(S * 0.83)], fill=(226, 230, 238, 255))
    d.rectangle([int(S * 0.40), int(S * 0.24), int(S * 0.60), int(S * 0.24) + sw], fill=(226, 230, 238, 255))
    return img.resize((size, size), Image.LANCZOS)


def og_card(lines, sub, label, out_dir=None, ladder=None, brand="shawn"):
    """1200x630 share card: crest + name block, serif headline (list of (text, gold?)), sub line, URL pill, headshot right."""
    W, H = 1200, 630
    S = 2
    img = radial_bg((W * S, H * S), cy=0.35).convert("RGBA")
    hs = Image.open(HEADSHOT).convert("RGB")
    ph = H * S
    hs = hs.resize((ph, ph), Image.LANCZOS).convert("RGBA")
    mask = Image.new("L", (ph, ph), 255)
    md = ImageDraw.Draw(mask)
    fade = int(ph * 0.45)
    for x in range(fade):
        md.line([(x, 0), (x, ph)], fill=int(255 * (x / fade) ** 1.6))
    hs.putalpha(mask)
    img.alpha_composite(hs, (W * S - ph, 0))
    base = img
    img = Image.new("RGBA", base.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    x = 110
    if brand == "vtv":
        # assessment cards: bigger crest, VALUE TO VICTORY in the name slot
        ch = 300
        c = crest.resize((int(crest.width * ch / crest.height), ch), Image.LANCZOS)
        img.alpha_composite(c, (110, 60))
        d.text((x + c.width + 40, 128), "VALUE TO VICTORY", font=ImageFont.truetype(str(FONTS / "segoeuib.ttf"), 64),
               fill=GOLD_SOFT + (255,))
        d.text((x + c.width + 42, 210), "by Shawn E. Decker", font=ImageFont.truetype(str(FONTS / "segoeui.ttf"), 40),
               fill=(200, 210, 228, 255))
        d.rectangle([x, 392, x + 120, 398], fill=GOLD + (255,))
        head_y = 420
    else:
        ch = 230
        c = crest.resize((int(crest.width * ch / crest.height), ch), Image.LANCZOS)
        img.alpha_composite(c, (110, 90))
        d.text((x + c.width + 36, 120), "SHAWN E. DECKER", font=ImageFont.truetype(str(FONTS / "segoeuib.ttf"), 36),
               fill=GOLD_SOFT + (255,))
        d.text((x + c.width + 36, 162), "Coach · Author · Speaker · AI Integration", font=ImageFont.truetype(str(FONTS / "segoeui.ttf"), 34),
               fill=(200, 210, 228, 255))
        d.rectangle([x, 336, x + 120, 342], fill=GOLD + (255,))
        head_y = 360
    # headline: largest size that fits 1180px wide and the vertical band 360..(sub)
    max_w, band = 1180, 330 if len(lines) <= 2 else 330
    size = 136 if len(lines) <= 2 else 104
    while True:
        f = ImageFont.truetype(str(FONTS / "georgiab.ttf"), size)
        if max(d.textlength(t, font=f) for t, _ in lines) <= max_w:
            break
        size -= 4
    y = head_y
    lh = int(size * 1.03)
    for t, gold in lines:
        d.text((x, y), t, font=f, fill=(GOLD if gold else (255, 255, 255)) + (255,))
        y += lh
    y += 30
    if ladder:
        # numbered steps: (title, descriptor)
        tf = ImageFont.truetype(str(FONTS / "segoeuib.ttf"), 42)
        df = ImageFont.truetype(str(FONTS / "segoeui.ttf"), 38)
        nf = ImageFont.truetype(str(FONTS / "segoeuib.ttf"), 30)
        for i, (title, desc) in enumerate(ladder, 1):
            r = 26
            cx, cy = x + r, y + 30
            d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=GOLD + (255,))
            nw = d.textlength(str(i), font=nf)
            d.text((cx - nw / 2, cy - 21), str(i), font=nf, fill=NAVY_OUT + (255,))
            d.text((x + 2 * r + 22, y + 2), title, font=tf, fill=(255, 255, 255, 255))
            tw = d.textlength(title, font=tf)
            d.text((x + 2 * r + 22 + tw + 18, y + 6), desc, font=df, fill=(190, 202, 222, 255))
            y += 74
        pill_y = y + 26
    else:
        d.text((x, y), sub, font=ImageFont.truetype(str(FONTS / "segoeui.ttf"), 46), fill=(214, 222, 236, 255))
        pill_y = y + 100
    url = ImageFont.truetype(str(FONTS / "segoeuib.ttf"), 34)
    tw = d.textlength(label, font=url)
    d.rounded_rectangle([x, pill_y, x + tw + 64, pill_y + 76], radius=38, fill=GOLD + (255,))
    d.text((x + 32, pill_y + 15), label, font=url, fill=NAVY_OUT + (255,))
    top, bot = img.getbbox()[1], img.getbbox()[3]
    base.alpha_composite(img, (0, (H * S - (bot - top)) // 2 - top))
    bd = ImageDraw.Draw(base)
    bd.rectangle([0, 0, W * S, 8], fill=GOLD + (255,))
    bd.rectangle([0, H * S - 8, W * S, H * S], fill=GOLD + (255,))
    return base.resize((W, H), Image.LANCZOS).convert("RGB")


LADDER = [("Free Assessment", "see where you're losing value"), ("Membership", "solo or as a couple"), ("Coaching", "for those who want to excel")]


def og_links():
    return og_card([("Value to", False), ("Victory", True)], "", "valuetovictory.com/links",
                   ladder=LADDER, brand="vtv")


CITY_CARDS = [("richmond", "Richmond, Virginia"), ("charlotte", "Charlotte, North Carolina"),
               ("raleigh", "Raleigh, North Carolina")]


def city_og_cards():
    """Share cards for the online city pages (/richmond/ /charlotte/ /raleigh/), 12-21."""
    for slug, place in CITY_CARDS:
        og_card([("Value to", False), ("Victory", True)], place, f"valuetovictory.com/{slug}",
                ladder=[("Coaching", "online, by video"), ("AI Integration", "for your business"),
                        ("Social Media", "reels and posting")], brand="vtv").save(
            ROOT / f"og-{slug}-v1.jpg", quality=88, optimize=True, progressive=True)


def main():
    tiny = {n: tiny_icon(n) for n in (16, 32, 48)}
    for n, im in tiny.items():
        im.save(ROOT / f"favicon-{n}.png", optimize=True)
    tiny[48].save(ROOT / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)],
                  append_images=[tiny[16], tiny[32]])
    app_icon(192).save(ROOT / "favicon.png", optimize=True)
    app_icon(180).convert("RGB").save(ROOT / "apple-touch-icon.png", optimize=True)  # opaque for iOS
    app_icon(512).save(ROOT / "icon-512.png", optimize=True)
    # maskable: keep the crest inside the 80% safe circle
    app_icon(512, crest_h=0.62, ring=False).save(ROOT / "icon-maskable-512.png", optimize=True)
    og_links().save(ROOT / "og-links-v6.jpg", quality=88, optimize=True, progressive=True)
    og_card([("Value to", False), ("Victory", True)], "", "valuetovictory.com",
            ladder=LADDER, brand="vtv").save(ROOT / "og-home-v6.jpg", quality=88, optimize=True, progressive=True)
    # assessment.valuetovictory.com card (copied into the vtv-assessment repo)
    og_card([("You're Not Broke or Stuck.", False), ("You're Losing Value", False), ("and Just Can't See It.", True)],
            "Free 5-minute assessment · find your top 3", "Show me my top 3  →", brand="vtv").save(
        ROOT / "og-assessment-v4.jpg", quality=88, optimize=True, progressive=True)
    # assessment pricing + coaching cards (copied into vtv-assessment repo)
    og_card([("Choose Your", False), ("Path.", True)], "Free assessment · Membership · 1-on-1 coaching",
            "See the plans  →", brand="vtv").save(ROOT / "og-assess-pricing-v2.jpg", quality=88, optimize=True, progressive=True)
    og_card([("Request a", False), ("Coaching Call.", True)], "Life coaching or real estate consulting · first session 20% off",
            "Request a call  →", brand="vtv").save(ROOT / "og-assess-coaching-v2.jpg", quality=88, optimize=True, progressive=True)
    og_card([("Value to", False), ("Victory", True)], "Roanoke Valley, Virginia", "valuetovictory.com/roanoke",
            ladder=[("Coaching", "for those who want to excel"), ("AI Integration", "for your business"),
                    ("Value Consulting", "real estate, from Goodview")], brand="vtv").save(
        ROOT / "og-roanoke-v2.jpg", quality=88, optimize=True, progressive=True)
    city_og_cards()
    (ROOT / "site.webmanifest").write_text("""{
  "name": "Value to Victory",
  "short_name": "VTV",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#060c1a",
  "theme_color": "#0a1322",
  "icons": [
    { "src": "/favicon.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
""", encoding="utf-8")
    print("built ->", ROOT)


if __name__ == "__main__":
    main()
