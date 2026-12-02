// Convert incoming photos to AVIF and point each blog post at its own image.
//   node scripts/import-images.mjs incoming-images
// Looks for {slug}.jpg|jpeg|png|webp for every slug in docs/image-plan.json.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const srcDir = process.argv[2];
if (!srcDir) { console.error('usage: node scripts/import-images.mjs <folder>'); process.exit(1); }
const plan = JSON.parse(fs.readFileSync('docs/image-plan.json', 'utf8'));
const dataFiles = ['lib/data/blog.ts', 'lib/data/guides/home-guides.ts', 'lib/data/guides/moving-guides.ts'];
fs.mkdirSync('public/blog', { recursive: true });

let done = 0;
for (const [slug, { file }] of Object.entries(plan)) {
  const src = ['jpg', 'jpeg', 'png', 'webp'].map((e) => path.join(srcDir, `${slug}.${e}`)).find((p) => fs.existsSync(p));
  if (!src) continue;
  const out = path.join('public/blog', file);
  await sharp(src).rotate().resize({ width: 1600, withoutEnlargement: true }).avif({ quality: 55 }).toFile(out);
  for (const f of dataFiles) {
    const s = fs.readFileSync(f, 'utf8');
    const re = new RegExp(`(slug: '${slug}',[\\s\\S]*?image: ')[^']*(')`);
    if (re.test(s)) fs.writeFileSync(f, s.replace(re, `$1/blog/${file}$2`));
  }
  console.log(`${slug} -> /blog/${file} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
  done++;
}
console.log(`${done} image(s) imported. Run the build and scripts/validate-content.ts afterwards.`);
