/**
 * Content checks for sub-service pages and posts. Run from the repo root:
 *   npx tsx --tsconfig tsconfig.json scripts/validate-content.ts
 * Exits 1 on any failure. Checks: unique slugs/titles/H1s across the whole
 * site, title and description lengths, titles never starting with "same day",
 * price rows that exist on the parent, valid area slugs, no area-slug clash,
 * every internal [text](/path) link resolving, and word counts.
 */
import { subServices } from '@/lib/data/subServices';
import { posts } from '@/lib/data/blog';
import { services } from '@/lib/data/services';
import { areaSlugs } from '@/lib/data/areas';
import { sameDayPages } from '@/lib/data/sameDayPages';
import type { BlogBlock } from '@/lib/data/types';

const errors: string[] = [];
const err = (where: string, msg: string) => errors.push(`${where}: ${msg}`);
const text = (blocks: BlogBlock[]) =>
  blocks.flatMap((b) => ('text' in b ? [b.text] : 'items' in b ? b.items : 'rows' in b ? b.rows.flat() : [])).join(' ');
const words = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').split(/\s+/).filter(Boolean).length;
const links = (t: string) => [...t.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1]);

const routes = new Set<string>([
  '/', '/services', '/areas', '/blog', '/quote', '/contact', '/about', '/same-day', '/guarantee', '/pricing',
  ...services.map((s) => `/services/${s.slug}`),
  ...areaSlugs.map((a) => `/areas/${a}`),
  ...services.flatMap((s) => areaSlugs.map((a) => `/services/${s.slug}/${a}`)),
  ...subServices.map((s) => `/services/${s.parent}/${s.slug}`),
  ...sameDayPages.map((p) => `/same-day/${p.slug}`),
  ...posts.map((p) => `/blog/${p.slug}`),
]);

const titles = new Map<string, string>();
const h1s = new Map<string, string>();
const uniq = (map: Map<string, string>, key: string, where: string, label: string) => {
  const k = key.trim().toLowerCase();
  if (map.has(k)) err(where, `duplicate ${label} (also on ${map.get(k)}): "${key}"`);
  map.set(k, where);
};
// existing pages' titles/H1s so new content cannot collide with them
for (const s of services) { uniq(titles, `Same Day ${s.keyword} in Dubai | From ${s.startingPrice} | UAE Quick`, `/services/${s.slug}`, 'title'); uniq(h1s, `Same-Day ${s.keyword} in Dubai`, `/services/${s.slug}`, 'h1'); }
for (const p of sameDayPages) { uniq(titles, p.title, `/same-day/${p.slug}`, 'title'); uniq(h1s, p.h1, `/same-day/${p.slug}`, 'h1'); }

const seenSub = new Set<string>();
for (const s of subServices) {
  const w = `/services/${s.parent}/${s.slug}`;
  const parent = services.find((p) => p.slug === s.parent);
  if (!parent) { err(w, `unknown parent ${s.parent}`); continue; }
  if (seenSub.has(w)) err(w, 'duplicate slug'); seenSub.add(w);
  if (areaSlugs.includes(s.slug)) err(w, 'slug clashes with an area slug');
  uniq(titles, s.title, w, 'title'); uniq(h1s, s.h1, w, 'h1');
  if (s.title.length > 65) err(w, `title ${s.title.length} chars (max 65)`);
  if (/^same[- ]day/i.test(s.title) || /^same[- ]day/i.test(s.h1)) err(w, 'title/H1 must not start with "same day"');
  if (s.metaDescription.length < 150 || s.metaDescription.length > 160) err(w, `description ${s.metaDescription.length} chars (150-160)`);
  for (const item of s.priceItems) if (!parent.pricing.some((r) => r.item === item)) err(w, `price row "${item}" not on parent ${s.parent}`);
  for (const a of s.areas) if (!areaSlugs.includes(a)) err(w, `unknown area ${a}`);
  const all = [s.answer, text(s.body), ...s.faqs.flatMap((f) => [f.q, f.a])].join(' ');
  const n = words(all); if (n < 500) err(w, `only ${n} words`);
  if (s.faqs.length < 3) err(w, `${s.faqs.length} FAQs (min 3)`);
  for (const l of links(all)) if (!routes.has(l)) err(w, `broken link ${l}`);
  if (/\[ASK OWNER/.test(all)) err(w, 'contains [ASK OWNER]');
}
const seenPost = new Set<string>();
for (const p of posts) {
  const w = `/blog/${p.slug}`;
  if (seenPost.has(w)) err(w, 'duplicate slug'); seenPost.add(w);
  uniq(titles, p.metaTitle, w, 'title'); uniq(h1s, p.title, w, 'h1');
  const isNew = p.datePublished >= '2026-11-30';
  if (isNew && p.metaTitle.length > 70) err(w, `metaTitle ${p.metaTitle.length} chars (max 70)`);
  if (isNew && (p.metaDescription.length < 150 || p.metaDescription.length > 160)) err(w, `description ${p.metaDescription.length} chars (150-160)`);
  if (isNew && /^same[- ]day/i.test(p.metaTitle)) err(w, 'metaTitle must not start with "same day"');
  for (const r of p.relatedServices) if (!services.some((s) => s.slug === r) && r !== 'vehicle-recovery') err(w, `unknown relatedService ${r}`);
  const all = [p.tldr, text(p.body), ...p.faqs.flatMap((f) => [f.q, f.a])].join(' ');
  for (const l of links(all)) if (!routes.has(l)) err(w, `broken link ${l}`);
  if (/\[ASK OWNER/.test(all)) err(w, 'contains [ASK OWNER]');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.datePublished)) err(w, 'bad datePublished');
  if (!/^\/(services|blog)\//.test(p.image)) err(w, `image ${p.image} is not a local file`);
  if (p.image.startsWith('/blog/') && !require('node:fs').existsSync(`public${p.image}`)) err(w, `image file public${p.image} missing`);
  if (isNew && words(all) < 700) err(w, `only ${words(all)} words (new posts need 700+)`);
}
console.log(`checked ${subServices.length} sub-service pages and ${posts.length} posts`);
if (errors.length) { console.log(errors.join('\n')); process.exit(1); }
console.log('OK');
