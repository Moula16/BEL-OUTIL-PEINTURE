import { cp, mkdir, rm, readFile, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { readSite, applySite } from './site.mjs';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');

const chk = spawnSync(process.execPath, [path.join(root, 'scripts/check.mjs')], { stdio: 'inherit' });
if (chk.status !== 0) throw new Error('Build stopped: data check failed.');

const data = JSON.parse(await readFile(path.join(root, 'public/data/products.json'), 'utf8'));
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(path.join(root, 'public'), out, { recursive: true });

const site = await readSite(path.join(root, 'public'));
for (const page of ['index.html', '404.html']) {
  const f = path.join(out, page);
  await writeFile(f, applySite(await readFile(f, 'utf8'), site));
}

// Public catalogue: drop internal-only fields; in live mode keep only reviewed products.
const INTERNAL = ['sourceRows', 'priceCandidatesDzd', 'priceReviewNote', 'originalImage'];
const famImage = new Map((data.families || []).map((f) => [f.id, f.image]));
const isLive = (p) => p.publishState === 'published' && !p.priceNeedsReview && Number.isInteger(p.priceDzd) && Number.isInteger(p.stockQty) && Boolean(p.image || famImage.get(p.familyId));
const publicProducts = data.products.filter(isLive).map((p) => {
  const c = { ...p };
  INTERNAL.forEach((k) => delete c[k]);
  return c;
});
const liveFamilyIds = new Set(publicProducts.map((p) => p.familyId));
const publicData = { ...data, products: publicProducts, families: (data.families || []).filter((f) => liveFamilyIds.has(f.id)) };
delete publicData.meta;
await writeFile(path.join(out, 'data/products.json'), JSON.stringify(publicData));

// Remove any product image no longer referenced by the public catalogue.
const keep = new Set([...publicProducts, ...publicData.families].map((p) => decodeURI(p.image || '').replace(/^\//, '')));
const { readdir, rm: rmf } = await import('node:fs/promises');
for (const f of await readdir(path.join(out, 'assets/products'))) {
  if (!keep.has(`assets/products/${f}`)) await rmf(path.join(out, 'assets/products', f));
}

const headers = `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/data/*\n  Cache-Control: public, max-age=300\n`;
await writeFile(path.join(out, '_headers'), headers);
console.log(`Static site built in ${out} (${publicProducts.length} live products in the public catalogue)`);
