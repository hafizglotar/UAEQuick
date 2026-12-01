#!/usr/bin/env python3
"""Crawl a running build and snapshot every route's SEO fields.
   python3 scripts/seo-crawl.py http://localhost:3457 out.json
   Starts from the sitemap plus /privacy and /terms, follows internal links."""
import sys, re, json, html, urllib.request, urllib.error, collections
base, out = sys.argv[1], sys.argv[2]
def get(p):
    try:
        r = urllib.request.urlopen(base + p); return r.status, r.read().decode()
    except urllib.error.HTTPError as e: return e.code, ''
sm = get('/sitemap.xml')[1]
insitemap = [re.sub(r'^https://www\.uaequick\.com', '', u) or '/' for u in re.findall(r'<loc>([^<]+)</loc>', sm)]
queue = collections.deque(insitemap + ['/privacy', '/terms']); seen = {}
strip = lambda x: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', x))).strip()
while queue:
    p = queue.popleft()
    if p in seen: continue
    st, h = get(p)
    if st != 200: seen[p] = {'status': st}; continue
    m = lambda rx: [html.unescape(x) for x in re.findall(rx, h)]
    types = []
    for blk in re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', h, flags=re.S):
        try: d = json.loads(blk)
        except Exception: types.append('INVALID-JSON'); continue
        for o in (d if isinstance(d, list) else [d]):
            if isinstance(o, dict) and o.get('@type'):
                t = o['@type']; types.append(t if isinstance(t, str) else '/'.join(t))
    body = re.sub(r'<script.*?</script>', '', h, flags=re.S)
    main = re.search(r'<main[^>]*>(.*?)</main>', body, flags=re.S)
    norm = lambda href: href.rstrip('/') or '/'
    links = {norm(x) for x in re.findall(r'<a[^>]+href="(/[^"#?]*)', body) if not x.startswith('/_next') and not x.startswith('/api')}
    mainlinks = {norm(x) for x in re.findall(r'<a[^>]+href="(/[^"#?]*)', main.group(1))} if main else set()
    seen[p] = {'status': 200, 'title': m(r'<title>([^<]*)</title>'), 'description': m(r'<meta name="description" content="([^"]*)"'),
               'canonical': m(r'<link rel="canonical" href="([^"]*)"'), 'robots': m(r'<meta name="robots" content="([^"]*)"'),
               'hreflang': m(r'<link rel="alternate" hrefLang="([^"]*)"'), 'h1': [strip(x) for x in re.findall(r'<h1[^>]*>(.*?)</h1>', h, flags=re.S)],
               'og': {k: v for k, v in re.findall(r'<meta property="(og:[^"]+)" content="([^"]*)"', h)},
               'schema': types, 'links_out': sorted(links), 'main_links_out': sorted(mainlinks), 'in_sitemap': p in insitemap,
               'words': len(strip(main.group(1)).split()) if main else 0}
    for l in links:
        if l not in seen: queue.append(l)
ok = {p: v for p, v in seen.items() if v.get('status') == 200}
inl = collections.defaultdict(set); inmain = collections.defaultdict(set)
for p, v in ok.items():
    for l in v['links_out']:
        if l != p: inl[l].add(p)
    for l in v['main_links_out']:
        if l != p: inmain[l].add(p)
for p, v in ok.items(): v['links_in'] = len(inl[p]); v['main_links_in'] = len(inmain[p])
json.dump(seen, open(out, 'w'), indent=1, sort_keys=True)
print('crawled', len(seen), 'ok', len(ok), 'non200', [(p, v['status']) for p, v in seen.items() if v.get('status') != 200])
