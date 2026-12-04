import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = async (rel) => JSON.parse(await readFile(path.join(root, rel), 'utf8'));
const data = await rd('public/data/products.json');
const wilayas = await rd('public/data/wilayas.json');
const communes = (await rd('public/data/communes.json')).communes;

const site = await rd('public/data/site.json');
const problems = [];
for (const k of ['storeName', 'brandLine1', 'brandLine2']) if (typeof site[k] !== 'string' || !site[k].trim()) problems.push(`site.json: "${k}" is required`);
const warnings = [];
const products = data.products;
const AVAIL = ['available', 'limited', 'unavailable', 'unknown'];
const STATES = ['published', 'draft', 'needs-review'];

for (const key of ['id', 'code', 'name']) {
  const values = products.map((p) => p[key]);
  if (values.some((v) => !v)) problems.push(`Empty product ${key}`);
  if (new Set(values).size !== values.length) problems.push(`Duplicate product ${key}`);
}
const catIds = new Set((data.categories || []).map((c) => c.id));
for (const p of products) {
  const tag = p.code || p.id;
  if (!catIds.has(p.categoryId)) problems.push(`${tag}: unknown category "${p.categoryId}"`);
  if (!Number.isInteger(p.minimumOrder) || p.minimumOrder < 1) problems.push(`${tag}: minimumOrder must be a positive integer`);
  if (p.stockQty !== null && (!Number.isInteger(p.stockQty) || p.stockQty < 0)) problems.push(`${tag}: stockQty must be null or a non-negative integer`);
  if (p.priceDzd !== null && (!Number.isInteger(p.priceDzd) || p.priceDzd <= 0)) problems.push(`${tag}: price must be null or a positive integer`);
  if (p.priceNeedsReview && p.priceDzd !== null) problems.push(`${tag}: unconfirmed price must remain null`);
  if (!AVAIL.includes(p.availability)) problems.push(`${tag}: invalid availability`);
  if (!STATES.includes(p.publishState)) problems.push(`${tag}: invalid publishState`);
  if (typeof p.imageIsTemporary !== 'boolean') problems.push(`${tag}: imageIsTemporary must be boolean`);
  if (p.image) {
    try { await stat(path.join(root, 'public', p.image.replace(/^\//, ''))); }
    catch { problems.push(`${tag}: image file missing (${p.image})`); }
  } else warnings.push(`${tag}: no image`);
  if (p.publishState === 'published') {
    if (p.priceDzd === null || p.priceNeedsReview) problems.push(`${tag}: published product has no confirmed price`);
    if (p.stockQty === null) problems.push(`${tag}: published product has no stock quantity`);
    if (p.imageIsTemporary) problems.push(`${tag}: published product still uses a temporary image`);
  }
}
const families = data.families || [];
const famIds = new Set(families.map((f) => f.id));
if (famIds.size !== families.length) problems.push('Duplicate family id');
if (new Set(families.map((f) => f.name.trim().toUpperCase())).size !== families.length) problems.push('Duplicate family name');
for (const f of families) if (!catIds.has(f.categoryId)) problems.push(`Family ${f.id}: unknown category`);
for (const f of families) if (f.image) { try { await stat(path.join(root, 'public', f.image.replace(/^\//, ''))); } catch { problems.push(`Family ${f.name}: image file missing (${f.image})`); } }
const labels = new Set();
const orphans = products.filter((p) => !p.familyId || !famIds.has(p.familyId));
if (orphans.length) problems.push(`${orphans.length} product(s) have no family yet. Open the product manager once: it groups them into families automatically (prices, stock and images are untouched), then run this check again.`);
for (const p of products) {
  if (!p.familyId || !famIds.has(p.familyId)) continue;
  if (families.find((f) => f.id === p.familyId).categoryId !== p.categoryId) problems.push(`${p.code}: category differs from its family`);
  const k = `${p.familyId}|${String(p.variantLabel || '').toUpperCase()}`;
  if (p.variantLabel && labels.has(k)) problems.push(`${p.code}: duplicate variant label in family`); labels.add(k);
}
for (const f of families) if (!products.some((p) => p.familyId === f.id)) warnings.push(`Family ${f.id} (${f.name}) has no product`);
if (wilayas.length !== 69) problems.push(`Expected 69 wilayas, got ${wilayas.length}`);
let total = 0;
for (const w of wilayas) {
  const list = communes[w.code] || [];
  total += list.length;
  if (list.length !== w.communeCount) problems.push(`Wilaya ${w.code}: ${list.length} communes, expected ${w.communeCount}`);
  if (list.some((c) => !c.fr || !c.ar)) problems.push(`Wilaya ${w.code}: commune with missing FR/AR name`);
}
if (total !== 1541) problems.push(`Expected 1541 communes, got ${total}`);
if (Object.keys(communes).some((k) => !wilayas.find((w) => w.code === k))) problems.push('communes.json references an unknown wilaya');

if (data.meta) {
  for (const p of products) {
    const [pre, num] = String(p.code).split('-');
    if ((data.meta.codeCounters?.[pre] ?? 0) < Number(num)) problems.push(`${p.code}: meta.codeCounters behind existing code`);
  }
}
const publishable = products.filter((p) => p.publishState === 'published').length;
if (problems.length) { console.error('CHECK FAILED\n' + problems.map((x) => ' - ' + x).join('\n')); process.exit(1); }
console.log(`Checks passed: ${products.length} products (${publishable} published, ${products.filter((p) => p.priceNeedsReview).length} price reviews), 69 wilayas / 1541 communes.`);
if (warnings.length) console.log(`Warnings: ${warnings.length}`);
