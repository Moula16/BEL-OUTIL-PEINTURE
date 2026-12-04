
import {
  cp,
  mkdir,
  rm,
  readFile,
  writeFile,
  readdir,
} from 'node:fs/promises';

import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { readSite, applySite } from './site.mjs';
import { fileURLToPath } from 'node:url';

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
);

const out = path.join(root, 'dist');

// GitHub Pages: /BEL-OUTIL-PEINTURE/
// Cloudflare and local builds: /
function normalizeBasePath(value) {
  const clean = String(value || '/').trim();

  if (!clean || clean === '/') {
    return '/';
  }

  return `/${clean.replace(/^\/+|\/+$/g, '')}/`;
}

const basePath = normalizeBasePath(
  process.env.BASE_PATH
);

// Check project data before building.
const chk = spawnSync(
  process.execPath,
  [path.join(root, 'scripts/check.mjs')],
  { stdio: 'inherit' }
);

if (chk.status !== 0) {
  throw new Error('Build stopped: data check failed.');
}

// Load product data.
const data = JSON.parse(
  await readFile(
    path.join(root, 'public/data/products.json'),
    'utf8'
  )
);

// Rebuild dist from public.
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

await cp(
  path.join(root, 'public'),
  out,
  { recursive: true }
);

// Apply central store branding.
const site = await readSite(
  path.join(root, 'public')
);

for (const page of ['index.html', '404.html']) {
  const file = path.join(out, page);

  await writeFile(
    file,
    applySite(
      await readFile(file, 'utf8'),
      site
    )
  );
}

// Remove internal-only fields from public products.
const INTERNAL = [
  'sourceRows',
  'priceCandidatesDzd',
  'priceReviewNote',
  'originalImage',
];

const famImage = new Map(
  (data.families || []).map(f => [f.id, f.image])
);

const isLive = p =>
  p.publishState === 'published' &&
  !p.priceNeedsReview &&
  Number.isInteger(p.priceDzd) &&
  Number.isInteger(p.stockQty) &&
  Boolean(p.image || famImage.get(p.familyId));

const publicProducts = data.products
  .filter(isLive)
  .map(p => {
    const product = { ...p };

    INTERNAL.forEach(key => delete product[key]);

    return product;
  });

const liveFamilyIds = new Set(
  publicProducts.map(p => p.familyId)
);

const publicData = {
  ...data,
  products: publicProducts,
  families: (data.families || []).filter(
    family => liveFamilyIds.has(family.id)
  ),
};

delete publicData.meta;

await writeFile(
  path.join(out, 'data/products.json'),
  JSON.stringify(publicData)
);

// Keep only product images referenced by the public catalogue.
const keep = new Set(
  [...publicProducts, ...publicData.families]
    .map(p => decodeURI(p.image || '').replace(/^\//, ''))
);

const productsImageDir = path.join(
  out,
  'assets/products'
);

for (const file of await readdir(productsImageDir)) {
  if (!keep.has(`assets/products/${file}`)) {
    await rm(
      path.join(productsImageDir, file),
      { force: true }
    );
  }
}

// Cloudflare Pages headers.
const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/data/*
  Cache-Control: public, max-age=300
`;

await writeFile(
  path.join(out, '_headers'),
  headers
);

// Prevent GitHub Pages Jekyll processing.
await writeFile(
  path.join(out, '.nojekyll'),
  ''
);

// Rewrite root-relative paths only in the generated dist.
// Source files in public remain unchanged.
async function rewriteBasePaths(directory) {
  const entries = await readdir(
    directory,
    { withFileTypes: true }
  );

  for (const entry of entries) {
    const file = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await rewriteBasePaths(file);
      continue;
    }

    if (
      !/\.(html|js|css|json|webmanifest|xml)$/i.test(
        entry.name
      )
    ) {
      continue;
    }

    let content = await readFile(file, 'utf8');

    if (basePath !== '/') {
      // Rewrite URLs such as /assets/, /data/, /css/ and /js/.
      content = content.replace(
        /(["'`])\/(assets|data|css|js)\//g,
        (_match, quote, folder) =>
          `${quote}${basePath}${folder}/`
      );

      // Rewrite the homepage link in 404.html.
      content = content.replace(
        /((?:href|src)\s*=\s*["'])\/(["'])/gi,
        (_match, prefix, quote) =>
          `${prefix}${basePath}${quote}`
      );
    }

    await writeFile(file, content);
  }
}

await rewriteBasePaths(out);

console.log(`Static site built in ${out}`);
console.log(`BASE_PATH: ${basePath}`);
console.log(
  `${publicProducts.length} live products in the public catalogue`
);
