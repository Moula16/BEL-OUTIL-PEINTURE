# BEL OUITIL PEINTURE

Bilingual (French / Arabic) static storefront preview using a single JSON product catalogue. The frontend is dependency-free: it runs on Node.js and deploys as static files to Cloudflare Pages.

## Run on Windows

1. Install Node.js LTS.
2. Extract this folder.
3. Open the folder in VS Code.
4. Open Terminal → New Terminal.
5. Run:

```powershell
npm run check
npm run dev
```

6. Open `http://localhost:4173` in your browser. Press `Ctrl+C` in the terminal to stop the local preview.

## Build for Cloudflare Pages

```powershell
npm run check
npm run build
```

Set Cloudflare Pages build command to `npm run build` and build output directory to `dist`. The `dist` folder is generated from `public` only; private source originals and local tools are not copied.

## Product source of truth

`public/data/products.json` is the single product catalogue consumed by the storefront. Product names preserve the French spelling from the owner's provided list. Full duplicate `GRATOIRE INOX ARONDE N20` is merged to one entry and retains the two unresolved source prices as candidates (500 / 300 DA); the product is price-blocked. `PINCEAU SABLI 100` (330 DA marked for review) and `ROULEAU SATINE 20 CM` (390 DA marked for review) are also price-blocked. Their `priceDzd` remains `null` until the owner confirms the final price.

All stock quantities are `null` because no inventory figures were supplied. The frontend therefore shows the products as pending and blocks ordering. When `previewMode` is set to `false`, the public catalogue automatically hides any product that has not been fully reviewed, priced, stocked, marked available, and assigned a real image; products marked unavailable can still be shown without a purchase action. No stock amount or availability has been invented. The default minimums are encoded from the product family: 12 for GRATOIRE/GRATOIRF and PINCEAU, 20 for ROULEAU, 10 for the other families.

Each product has an image file in `public/assets/products/` named with its exact original French product name plus `.webp`. These are **temporary generated visual samples**, not photographs of the actual stock. Replace each file with the correct product montage later, keeping the same filename, then set `imageIsTemporary` to `false` after verification.

## Algerian wilayas and communes

`public/data/wilayas.json` (69 wilayas) and `public/data/communes.json` (1,541 communes, FR + AR, grouped by wilaya) are bundled locally; checkout needs no external request. Source: `syscli/algeria` (MIT), which documents the Journal officiel texts. `npm run check` verifies every commune count per wilaya.

## Windows product manager

See `local-tools/windows-product-manager/README_AR.md`. It edits `public/data/products.json` directly and publishes only that file plus `public/assets/products/*` to GitHub.

## Store name

Edit `public/data/site.json` only (`storeName`, `brandLine1`, `brandLine2`). `index.html`/`404.html` use `{{STORE_NAME}}` placeholders filled by the dev server and by `npm run build`; the storefront and the order message read the same file.

## Product families

Products that differ only by size (GRATOIRE INOX ARONDE N10…N60, PINCEAU BEL, …) are grouped into **families**. The storefront shows one card per family; its page lists every variant with its own unit price, availability and quantity box, so a customer can order several variants at once. Each variant keeps its own code, price, stock and minimum. `families` and `familyId` / `variantLabel` live in `public/data/products.json`.

## Going live

The site ships production-clean: no sample images, no preview banners. Until products are complete it shows "Notre catalogue arrive bientôt" with WhatsApp / phone buttons. A product appears automatically once it has a confirmed price, a stock quantity, an availability state and a real image (the owner can still hide it). Three prices need the owner's decision: GRATOIRE INOX ARONDE N20, PINCEAU SABLI 100, ROULEAU SATINE 20 CM.

Cloudflare Pages: build command `npm run build`, output directory `dist`.

The site cannot reserve stock between simultaneous customers; orders are confirmed manually.

## Important behavior

- Starts in light mode on every new page visit; theme is not saved to `localStorage`.
- Language is selected from browser language (Arabic if browser language is Arabic; French otherwise) and can be toggled.
- Product names remain in French in both interfaces.
- Cart uses `sessionStorage`, not `localStorage`.
- Cart count represents distinct products, not total units.
- The order is prepared as a WhatsApp or e-mail draft; it is not sent automatically and is not confirmed until the store contacts the customer.
- Delivery is shown as free; payment is cash on delivery.
- No customer-facing store address is displayed.
