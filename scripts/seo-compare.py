#!/usr/bin/env python3
"""Compare a crawl against seo-baseline.json. Exit 1 if any baseline route changed.
   python3 scripts/seo-compare.py seo-baseline.json now.json"""
import json, sys, collections
b = json.load(open(sys.argv[1])); a = json.load(open(sys.argv[2]))
F = ['title', 'description', 'canonical', 'h1', 'robots', 'hreflang', 'og']
missing = [p for p in b if p not in a or a[p].get('status') != 200]
diffs = [(p, k, v.get(k), a[p].get(k)) for p, v in b.items() if p not in missing for k in F if v.get(k) != a[p].get(k)]
print('baseline routes:', len(b), '| missing/non-200 now:', missing, '| field differences:', len(diffs))
for d in diffs[:20]: print('  DIFF', d)
new = sorted(p for p in a if p not in b); print('new routes:', len(new))
ok = {p: v for p, v in a.items() if v.get('status') == 200}
for k in ['title', 'description', 'h1', 'canonical']:
    c = collections.Counter(tuple(v[k]) for v in ok.values()); d = [x for x, n in c.items() if n > 1]
    print('  duplicate', k, ':', len(d), d[:3])
lost = [p for p in b if p in a and set(b[p]['links_out']) - set(a[p]['links_out'])]
print('existing pages that LOST an internal link:', len(lost), lost[:5])
losts = [p for p in b if p in a and set(b[p]['schema']) - set(a[p]['schema'])]
print('existing pages that LOST a schema type:', len(losts))
sys.exit(1 if (missing or diffs or lost or losts) else 0)
