import {
  cp,
  mkdir,
  rm,
  readFile,
  writeFile,
  readdir,
} from 'node:fs/promises';

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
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

// Fingerprint each local product/family image by content.
// The original public/ catalogue remains unchanged. Only dist receives
// content-hashed filenames, so replacing an image under the same source name
// creates a new public URL and bypasses the browser's immutable-image cache.
async function fingerprintImage(entry) {
  if (typeof entry.image !== 'string' || !entry.image.trim()) {
    return;
  }

  const originalPath = entry.image.split(/[?#]/, 1)[0];

  // Leave external images alone. The catalogue normally uses local product images.
  if (/^(?:[a-z]+:)?\/\//i.test(originalPath)) {
    return;
  }

  const decodedPath = decodeURI(originalPath).replace(/^\/+/, '');

  // Only fingerprint the local product-image directory.
  if (!decodedPath.startsWith('assets/products/')) {
    return;
  }

  const sourceFile = path.resolve(out, ...decodedPath.split('/'));
  const productImagesRoot = `${path.resolve(out, 'assets/products')}${path.sep}`;

  if (!sourceFile.startsWith(productImagesRoot)) {
    throw new Error(`Unsafe product image path: ${entry.image}`);
  }

  // Fail the build rather than silently publishing a broken/stale image link.
  const imageBytes = await readFile(sourceFile);
  const fingerprint = createHash('sha256')
    .update(imageBytes)
    .digest('hex')
    .slice(0, 12);

  const parsed = path.posix.parse(decodedPath);
  const fingerprintedPath = path.posix.join(
    parsed.dir,
    `${parsed.name}.${fingerprint}${parsed.ext}`
  );

  const fingerprintedFile = path.join(
    out,
    ...fingerprintedPath.split('/')
  );

  await writeFile(fingerprintedFile, imageBytes);

  entry.image = `${originalPath.startsWith('/') ? '/' : ''}${fingerprintedPath}`;
}

for (const product of publicData.products) {
  await fingerprintImage(product);
}

for (const family of publicData.families) {
  await fingerprintImage(family);
}

await writeFile(
  path.join(out, 'data/products.json'),
  JSON.stringify(publicData)
);

// Keep only product images referenced by the public catalogue.
// At this point the references contain the new content-hashed filenames.
const keep = new Set(
  [...publicData.products, ...publicData.families]
    .map(p => decodeURI(String(p.image || '').split(/[?#]/, 1)[0]).replace(/^\/+/, ''))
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

// Cloudflare Workers Static Assets and Cloudflare Pages headers.
// Product image filenames are content-hashed, so immutable caching is safe.
// Product JSON must revalidate immediately to pick up the latest catalogue.
const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/data/*
  Cache-Control: public, max-age=0, must-revalidate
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
