# Content batch 2 brief (2026-12-10)

Build the remaining `Decision = Build` rows of `docs/topical-map-reconciled.csv` that are not in `docs/new-urls-2026-12-01.txt`. 73 pages: 27 sub-service pages and 46 guides, split by pillar into six files each for sub-services (`lib/data/sub-services/b2-*.ts`) and guides (`lib/data/guides/b2-*.ts`). The aggregators already import every file, so run the validator at any time:

```
npx tsx --tsconfig tsconfig.json scripts/validate-content.ts
npx tsc --noEmit -p .
```

## Hard rules (from the owner)

- Never change any existing file except your own two `b2-*.ts` files. No edits to existing URLs, titles, metas, H1s, redirects, sitemap, robots, body copy.
- Only ADD. Every page has a unique title, meta, H1 and self-canonical (canonical is automatic).
- Protect the ranked same-day pages: no title or H1 starts with "same day"/"same-day". Don't target "same day {service} Dubai" or "{service} Dubai" head terms, and don't reuse the keyword of any existing post or sub-service (see the slug/metaTitle lists the validator holds; grep `lib/data/blog.ts`, `lib/data/guides/*.ts`, `lib/data/subServices.ts`, `lib/data/sub-services/*.ts`).
- Facts: use ONLY facts already on the site. Prices come from the parent service's pricing table in `lib/data/services.ts` and are named in `priceItems` (sub-services) or quoted exactly (guides). Real facts you may use: 4 PM cut-off for a same-day visit, hours 8 AM-10 PM 7 days, no call-out fee, fixed price quoted before work, 30-day guarantee, 14 communities served (slugs in `lib/data/areas.ts`), Al Nahda base, licensed technicians. Do NOT invent reviews, counts, percentages, response-time figures ("2-4 hours"), years in business, awards, or third-party fees/timelines (DEWA, Ejari, RERA, building management). For third-party processes describe the steps in general terms and tell the reader to confirm current fees on the official app/site. If a fact is missing, write around it; never write `[ASK OWNER]` into the content.
- Jobs without a price row: say it is quoted in writing on the visit / after seeing the job. Never state a number that is not a pricing row.

## Formats

Sub-service (`SubService` in `lib/data/subServices.ts`): `parent`, `slug` (from the Real URL), `name`, `title` ≤65 chars ending `| UAE Quick`, `metaDescription` 150-160 chars, `h1`, `answer` 40-60 words, `priceItems` (exact `item` strings of the parent's rows, 2-3 of them), `body` (BlogBlock[], 500-800 words incl. h2/h3/p/ul; inline links as `[text](/path)`), `faqs` (3-5), `areas` (3-4 valid area slugs). Each body links to: the parent `/services/{parent}`, one sibling sub-service, one related guide, and `/same-day` or `/pricing` where natural.

Guide (`BlogPost` in `lib/data/types.ts`): `slug` from the Real URL, `title` (H1), `metaTitle` ≤70 chars ending `| UAE Quick`, `metaDescription` 150-160 chars, `excerpt`, `category` (use an existing one: 'AC & Cooling', 'Plumbing', 'Handyman', 'Electrical', 'Cleaning', 'Moving', 'Painting', 'Interior Design', 'Garden', 'Pool', 'Home Care' - check existing posts and reuse spelling), `keywords` 3-5, `datePublished: '2026-12-10'`, `dateModified: '2026-12-10'`, `author: 'UAE Quick Team'`, `readingMinutes`, `image` (an existing file under `public/services/`: ac-maintenance, uaequick-electrician-2, uaequick-villa-cleaning, moving, uaequick-painting-1, uaequick-interior-restaurant, garden-maintenance, swimming-pool, services-imgs), `tldr` 50-80 words answering the query directly, `body` 800-1100 words with h2/h3/p/ul/ol/table, `faqs` 3-5, `relatedServices` 1-2 parent slugs. Each body links to 2 service or sub-service pages and 1-2 area pages (`/areas/{slug}` or `/services/{parent}/{area}`), plus one related guide.

Tone: plain, specific, Dubai-specific (heat, dust, humidity, DEWA/chiller buildings, villa vs tower), no fluff, no marketing superlatives. Prefer "we" sparingly. British spelling.

## Clash checks before you write

For each row, grep existing titles for the row's keyword. If an existing page already answers the same query, re-angle your page (different intent) and keep the keyword out of the title. Notes in the CSV that say "Links up to /services/x until /services/x/y exists" are stale where y now exists; link to the sub-service.

## Done means

Your two files compile, `validate-content.ts` reports no errors mentioning your slugs, and you reply with: the list of URLs written, word counts, any row you skipped and why, and any clash you re-angled.
