#!/usr/bin/env python3
"""Tell Bing (and every IndexNow engine) which pages changed in a production deploy.

Runs from .github/workflows/indexnow.yml after Vercel reports a successful Production
deployment. A URL is submitted when it is in the live sitemap AND either
  - its <lastmod> is within --since-days (pages whose sitemap date was bumped), or
  - the file behind it changed in the deployed commit (--changed-files, mapped with --map).
Unchanged pages are never resubmitted, which is what Bing asks for.

Standard library only. --dry-run prints what would be sent.
"""
import argparse
import datetime as dt
import json
import re
import sys
import urllib.error
import urllib.request
from urllib.parse import urlsplit

KEY = 'b32a2387f62dd5cf3ccb29f0fce70422'  # gitleaks:allow — public by design: served as /<key>.txt on every site
ENDPOINT = 'https://api.indexnow.org/indexnow'
UA = 'vtv-indexnow/1.0 (+GitHub Actions)'


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode('utf-8', 'replace')


def read_sitemap(url, depth=0):
    """[(loc, lastmod or None)], following one level of sitemap index."""
    xml = fetch(url)
    out = []
    for block in re.findall(r'<(?:url|sitemap)>(.*?)</(?:url|sitemap)>', xml, re.S):
        loc = re.search(r'<loc>\s*([^<\s]+)\s*</loc>', block)
        if not loc:
            continue
        mod = re.search(r'<lastmod>\s*([^<\s]+)\s*</lastmod>', block)
        loc = loc.group(1).replace('&amp;', '&')
        if '<sitemap>' in xml and depth == 0 and loc.endswith('.xml'):
            out += read_sitemap(loc, 1)
        else:
            out.append((loc, mod.group(1) if mod else None))
    return out


def norm_path(p):
    p = re.sub(r'\.html$', '', p or '/')
    p = re.sub(r'/index$', '/', p)
    return p.rstrip('/') or '/'


def parse_date(s):
    try:
        return dt.date.fromisoformat(s[:10])
    except (TypeError, ValueError):
        return None


def map_files(files, rules):
    """rules: 'prefix=>urlprefix' pairs; an HTML file under prefix maps to urlprefix + rest."""
    paths = set()
    for f in files:
        f = f.strip().replace('\\', '/')
        if not f.endswith('.html'):
            continue
        for rule in rules:
            src, _, dst = rule.partition('=>')
            if f.startswith(src):
                rest = f[len(src):]  # only paths that are also in the live sitemap get sent
                if src.endswith('prerender/') and rest == 'home.html':
                    rest = 'index.html'
                paths.add(norm_path(dst + rest))
                break
    return paths


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--sitemap', action='append', required=True, help='live sitemap URL (repeatable)')
    ap.add_argument('--since-days', type=int, default=2)
    ap.add_argument('--changed-files', help='file listing paths changed in the deployed commit')
    ap.add_argument('--map', action='append', default=[], help="'repo/prefix/=>/url/prefix/' (repeatable)")
    ap.add_argument('--today', help='YYYY-MM-DD, for testing')
    ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()

    today = dt.date.fromisoformat(a.today) if a.today else dt.datetime.now(dt.timezone.utc).date()
    cutoff = today - dt.timedelta(days=a.since_days)

    entries = []
    for sm in a.sitemap:
        entries += read_sitemap(sm)
    print(f'sitemap URLs: {len(entries)} (cutoff {cutoff})')

    changed_paths = set()
    if a.changed_files:
        files = open(a.changed_files, encoding='utf-8').read().split()
        changed_paths = map_files(files, a.map)
        print(f'changed files: {len(files)} -> page paths: {sorted(changed_paths) or "none"}')

    picked, why = [], {}
    for loc, mod in entries:
        d = parse_date(mod)
        if d and d >= cutoff:
            picked.append(loc); why[loc] = f'lastmod {mod[:10]}'
        elif norm_path(urlsplit(loc).path) in changed_paths:
            picked.append(loc); why[loc] = 'file changed'
    picked = list(dict.fromkeys(picked))[:10000]

    if not picked:
        print('nothing changed: no submission')
        return 0

    by_host = {}
    for u in picked:
        by_host.setdefault(urlsplit(u).netloc, []).append(u)

    failed = False
    for host, urls in by_host.items():
        print(f'\n{host}: {len(urls)} URL(s)')
        for u in urls:
            print(f'  {u}  ({why[u]})')
        body = {'host': host, 'key': KEY, 'keyLocation': f'https://{host}/{KEY}.txt', 'urlList': urls}
        if a.dry_run:
            print('  dry run: not sent')
            continue
        req = urllib.request.Request(ENDPOINT, data=json.dumps(body).encode(), method='POST',
                                     headers={'Content-Type': 'application/json; charset=utf-8', 'User-Agent': UA})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                print(f'  IndexNow: {r.status}')
        except urllib.error.HTTPError as e:
            print(f'  IndexNow: {e.code} {e.read()[:300]!r}')
            # 429 = slow down, try next deploy. 403/422 = key or URL problem worth a red X.
            failed = failed or e.code != 429
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main())
