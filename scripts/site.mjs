import { readFile } from 'node:fs/promises';
import path from 'node:path';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The store name lives in ONE file: public/data/site.json */
export async function readSite(publicDir) {
  return JSON.parse(await readFile(path.join(publicDir, 'data', 'site.json'), 'utf8'));
}

/** Replaces {{STORE_NAME}}, {{BRAND_LINE1}}, {{BRAND_LINE2}} in an HTML page. */
export function applySite(html, site) {
  return html.replaceAll('{{STORE_NAME}}', esc(site.storeName)).replaceAll('{{BRAND_LINE1}}', esc(site.brandLine1)).replaceAll('{{BRAND_LINE2}}', esc(site.brandLine2));
}
