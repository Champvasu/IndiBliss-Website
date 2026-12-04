# Indie Bliss image asset audit

Scope: project workspace, including `src` and the generated `dist` output; `node_modules` is excluded because it contains installed third-party dependencies rather than project assets. Original upload names below come from the supplied attachments; current project filenames were assigned when they were copied into the workspace. Dimensions are in pixels.

## Founder photographs

| Original upload | Current location | Format | Dimensions | Visible subject | Intended website location |
| --- | --- | --- | --- | --- | --- |
| WhatsApp Image 2026-12-04 at 8.59.06 PM.jpeg | `src/assets/founders/founder-photo-1.jpeg` | JPEG | 467 × 600 | Animesh Farkiya, in white clothing against a floral background | Founder preview and profile |
| WhatsApp Image 2026-12-04 at 9.30.42 PM.jpeg | `src/assets/founders/founder-photo-2.jpeg` | JPEG | 1060 × 1600 | Aman Mandliya, in dark clothing standing by an aircraft | Founder preview and profile |

The owner confirmed that Animesh Farkiya is in the first photo; the second photo is therefore assigned to Aman Mandliya. Both are configured in `src/config/companyConfig.js`.

## Product mockups

Each original PNG and its optimized JPEG depict the same labeled product. The original upload names refer to the supplied files; the JPEGs were derived for the website. All four JPEGs are used on Home, Products and Gallery via `src/data/products.js`.

| Original upload | Current source location | Format | Dimensions | Subject | Intended website location |
| --- | --- | --- | --- | --- | --- |
| Indibliss Pure Water Bottle.png | `src/assets/products/bottle-250ml.png` | PNG | 1536 × 1024 | Bottle labeled 250 ml | Original source; Home, Products, Gallery via JPEG |
| Indibliss Pure Water Bottle.png | `src/assets/products/bottle-250ml.jpg` | JPEG | 1200 × 800 | 250 ml bottle | Home, Products, Gallery |
| Indibliss Pure Water Bottle Studio Shot.png | `src/assets/products/bottle-500ml.png` | PNG | 1536 × 1024 | Bottle labeled 500 ml | Original source; Home, Products, Gallery via JPEG |
| Indibliss Pure Water Bottle Studio Shot.png | `src/assets/products/bottle-500ml.jpg` | JPEG | 1200 × 800 | 500 ml bottle | Home, Products, Gallery |
| Indibliss Pure Water Product Shot (1).png | `src/assets/products/bottle-1l.png` | PNG | 1536 × 1024 | Bottle labeled 1 L | Original source; Home, Products, Gallery via JPEG |
| Indibliss Pure Water Product Shot (1).png | `src/assets/products/bottle-1l.jpg` | JPEG | 1200 × 800 | 1 L bottle | Home, Products, Gallery |
| Indibliss Pure Water Bottle Splash (1).png | `src/assets/products/bottle-2l.png` | PNG | 1536 × 1024 | Bottle labeled 2 L | Original source; Home, Products, Gallery via JPEG |
| Indibliss Pure Water Bottle Splash (1).png | `src/assets/products/bottle-2l.jpg` | JPEG | 1200 × 800 | 2 L bottle | Home, Products, Gallery |

## Generated build copies

These JPEGs are byte-identical to their matching source JPEGs, verified by SHA-256. Their hashed filenames are generated build output and may change on a future build.

| Original upload | Current build location | Format | Dimensions | Subject | Intended website location |
| --- | --- | --- | --- | --- | --- |
| Indibliss Pure Water Bottle.png | `dist/assets/bottle-250ml-DtyaVprs.jpg` | JPEG | 1200 × 800 | 250 ml bottle | Built Home, Products, Gallery |
| Indibliss Pure Water Bottle Studio Shot.png | `dist/assets/bottle-500ml-BkyyM_Ad.jpg` | JPEG | 1200 × 800 | 500 ml bottle | Built Home, Products, Gallery |
| Indibliss Pure Water Product Shot (1).png | `dist/assets/bottle-1l-CYR2VBMP.jpg` | JPEG | 1200 × 800 | 1 L bottle | Built Home, Products, Gallery |
| Indibliss Pure Water Bottle Splash (1).png | `dist/assets/bottle-2l-BxY8FIDi.jpg` | JPEG | 1200 × 800 | 2 L bottle | Built Home, Products, Gallery |

## Other findings

- The logo and sticker are visible within the bottle mockups, but no separate logo or sticker file is present in the project. The site currently uses a provisional text mark.
- No factory, machinery, bottling, purification, testing or certificate images are present. The `branding`, `manufacturing`, `gallery` and shared `images` asset directories have no image files. The Gallery currently reuses the product mockups.
- No project-owned WEBP or standalone SVG image files were found. The PNG/JPEG pairs are intentional source/optimized variants, and the `dist` JPEGs are build copies; no files were moved or removed.
- Source folders are already organized by purpose. No reorganization is necessary for this audit.
