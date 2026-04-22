# TIGON USA - Golf Cart Dealership Website

## Overview
A vehicle dealership website for TIGON USA that pulls inventory from the Tigon DMS API. Displays new and used golf carts with images, pricing, specifications, and "Call Now" CTAs.

## Architecture
- **Frontend**: React + TypeScript + Vite with Tailwind CSS + shadcn/ui
- **Backend**: Express.js proxy to Tigon DMS API with in-memory caching + PostgreSQL for taxonomy catalog
- **PostgreSQL** — used only for taxonomy/catalog data (taxonomies, terms, assignments, redirects); all inventory data stays in-memory from DMS API

## Key Features
- Home page with hero, featured inventory, brands, and store locations
- Full inventory page with filters (condition, power type, brand, model, color, seating, drivetrain, location)
- Individual cart detail pages with image gallery, specs, battery/engine info, Monroney window sticker
- All CTAs are "Call Now" (tel:1-844-844-6638) AND "Apply Now" (0% financing: https://tigongolfcarts.com/apply-for-financing/)
- Dark/light theme toggle
- Responsive design
- Static brand pages for DENAGO (6 models), EVOLUTION (31 models), SWIFT EV (4 models), TEKO EV (5 models), and TARA EV (5 models) — never fetched from DMS
- 14 additional brand pages (models ready to add): ICON, EPIC, ATLAS, CLUB CAR, ROYAL, CUSHMAN, COLEMAN, COLUMBIA, STAR, EZGO, TOMBERLINE, YAMAHA, BINTELLI, CRICKET
- Daily inventory refresh at 11 PM EST (scheduled), startup refresh on boot, background image fetch for carts missing photos
- 14 dealership location pages with store-specific inventory, map, phone, social links
- 50 state landing pages with SEO, maps, H1-H6 headings, live inventory
- 3,235 county/equivalent landing pages with unique SEO copy, embedded maps, live inventory, 8 deterministic copy variants
- 2,555 Pennsylvania + 933 New York + 567 New Jersey + 500 Arkansas + 482 Maine + 482 California + 464 Alabama + 408 Florida + 351 Massachusetts + 247 Vermont + 169 Connecticut + 157 Maryland + 148 Alaska + 91 Arizona + 77 Delaware + 189 Virginia + 548 North Carolina + 255 South Carolina + 537 Georgia + 39 Rhode Island municipality pages at `/:state/:county/:town` with SEO, maps, live inventory, 8 copy variants; PA, NJ, DE, VA, NC, SC, GA, FL, MD, NY, RI, MA, VT, ME, CT, AL, AK, AZ, AR, and CA county pages include a browseable municipalities grid

## Condition Logic — AUTHORITATIVE RULE
Condition is determined by TWO signals (either one → USED):
1. **DMS field** `isUsed === true` → USED
2. **Year fallback**: if `cartType.year < currentYear` (i.e., < 2026) → USED (DMS frequently sends `isUsed: false/null` for older stock)

| Scenario | Condition | Badge | Price Label |
|----------|-----------|-------|-------------|
| `isUsed: true` (any year) | **USED** | "Used" (secondary/grey badge) | "Price" |
| `isUsed: false/null` + year < 2026 | **USED** | "Used" | "Price" |
| `isUsed: false/null` + year = 2026 | **NEW** | "New" (primary/green badge) | "MSRP" |
| `isUsed: false/null` + no year | **NEW** | "New" | "MSRP" |

### Implementation — same pattern in every file, no exceptions:
```ts
const CURRENT_YEAR = new Date().getFullYear();
const cartYear = cart.cartType?.year ? Number(cart.cartType.year) : null;
const isUsed = cart.isUsed === true || (cartYear !== null && cartYear < CURRENT_YEAR);
```

Applied consistently in:
- `client/src/components/cart-card.tsx` — badge + MSRP/Price label on every inventory card
- `client/src/pages/cart-detail.tsx` — badge + Condition row in Details accordion
- `client/src/components/related-products.tsx` — badge on related products grid
- `server/routes.ts` — sort order (new sorted higher than used)
- `server/catalog-routes.ts` — archive page sort order
- `shared/schema.ts` — `isUsed: z.boolean().optional().nullable()` with inline comment

### Inventory filter params (separate from condition):
- `isNew=true` / `isUsed=true` are **DMS API query params** for filtering which carts to fetch
- They do NOT affect the badge/condition display — the badge always reads `cart.isUsed`
- Home page uses `?isNew=true` to show new inventory section only
- State pages, dealership pages, and full inventory use no condition filter (show all)

## External API (Tigon DMS)
Base URL: `https://api.tigondms.com/wp-website`
- `POST /get-carts` - paginated inventory with filters
- `POST /get-cart-by-id` - single cart details
- `GET /tigon-stores` - store locations
- `POST /get-cart-models` - models by make
- `POST /get-cart-colors` - colors by make

## Project Structure
- `client/src/pages/` - Home, Inventory, CartDetail, Financing, NotFound
- `client/src/pages/brands/` - denago.tsx, evolution.tsx, swift-ev.tsx, teko-ev.tsx, tara-ev.tsx (brand landings); matching `-model.tsx` files (detail pages)
- `client/src/pages/states/state-landing.tsx` - shared template for all 50 state pages
- `client/src/pages/dealerships/dealership-page.tsx` - shared template for all 14 dealership pages
- `client/src/pages/locations.tsx` - `/location` grid of all 50 state cards
- `client/src/components/` - Header, Footer, CartCard, InventoryFilters, ThemeProvider, StaticVehiclePage, PdfSticker
- `client/src/data/` - denago-models.ts, evolution-models.ts, swift-ev-models.ts, teko-ev-models.ts, tara-ev-models.ts, states.ts, dealerships.ts, pa-municipalities.ts (2,555 PA), nj-municipalities.ts (567 NJ), de-municipalities.ts (77 DE), va-municipalities.ts (189 VA), nc-municipalities.ts (548 NC), sc-municipalities.ts (255 SC), ga-municipalities.ts (537 GA), fl-municipalities.ts (408 FL), md-municipalities.ts (157 MD), ny-municipalities.ts (933 NY), ri-municipalities.ts (39 RI), ma-municipalities.ts (351 MA), vt-municipalities.ts (247 VT), me-municipalities.ts (482 ME), ct-municipalities.ts (169 CT), al-municipalities.ts (464 AL), ak-municipalities.ts (148 AK), az-municipalities.ts (91 AZ), ar-municipalities.ts (500 AR), ca-municipalities.ts (482 CA)
- `client/src/lib/constants.ts` - shared constants, helpers (PHONE_NUMBER, PHONE_TEL, APPLY_URL, etc.)
- `server/routes.ts` - API proxy routes with caching, scheduled refresh at 11 PM EST
- `shared/schema.ts` - TypeScript types/Zod schemas for DMS data
- `client/public/assets/denago/` - 6 model images
- `client/public/assets/evolution/` - 29 model images
- `client/public/assets/swift-ev/` - 4 model images
- `client/public/assets/teko-ev/` - 5 model images
- `client/public/assets/tara-ev/` - 5 model images

## State Landing Pages
50 individual state landing pages live in `client/src/pages/states/state-landing.tsx` (single shared template) with data in `client/src/data/states.ts`. Routes use `/:state` slug pattern (e.g. `/florida`, `/south-carolina`). Each state page has:
- Unique H1, H2, H3, H4, H5, H6 headings
- Unique meta title, meta description, and OG tags (set via useEffect)
- Unique intro copy, city list, highlights, and regulations per state
- Google Maps embed centered on that state's featured community
- Live inventory grid (8 carts, new + used, sorted images-first)
- All CTAs: Call Now (red) + Apply for Financing + Browse Inventory

## Dealership Location Pages
14 individual dealership pages in `client/src/pages/dealerships/dealership-page.tsx` with data in `client/src/data/dealerships.ts`. Each page:
- Matches by city to DMS store → fetches that store's inventory via `storeIds` filter
- Falls back to full inventory if no location match
- Shows address, phone, Google Maps embed, social links (Facebook, YouTube, Pinterest, Google Review)
- CTA: Call Now (location-specific number), Apply for Financing, Get Directions

| Slug | Location |
|------|----------|
| `/hatfield` | Hatfield, PA — 215-595-8736 |
| `/ocean-view` | Ocean View, NJ — 609-840-0404 |
| `/long-pond` | Long Pond, PA — 570-580-0567 |
| `/pocono` | Pocono Pines, PA — 570-643-0152 |
| `/dover` | Dover, DE — 302-546-0010 |
| `/scranton-wilkes-barre` | Scranton, PA — 570-344-4443 |
| `/raleigh` | Raleigh, NC — 984-489-0296 |
| `/south-bend` | South Bend, IN — 574-703-0456 |
| `/gloucester-point` | Gloucester Point, VA — 804-792-0234 |
| `/bayville` | Bayville, NJ — 732-908-7166 |
| `/waretown` | Waretown, NJ — 732-998-8146 |
| `/orangeburg` | Orangeburg, SC — 803-596-0246 |
| `/swanton` | Swanton, OH — 419-402-8400 |
| `/lecanto` | Lecanto, FL — 352-453-0345 |
| `/rio-grande` | Rio Grande, NJ — 609-551-0234 |

## Routes
- `/` - Home
- `/inventory` - Live DMS inventory with filters
- `/golfcart/:slug` - Individual cart detail (DMS)
- `/financing` - Financing page
- `/location` - All 50 state location cards grid
- `/denago` - DENAGO brand landing
- `/denago/:model` - DENAGO model detail page
- `/evolution` - EVOLUTION brand landing
- `/evolution/:model` - EVOLUTION model detail page
- `/swift-ev` - SWIFT EV brand landing
- `/swift-ev/:model` - SWIFT EV model detail page
- `/teko-ev` - TEKO EV brand landing
- `/teko-ev/:model` - TEKO EV model detail page
- `/tara-ev` - TARA EV brand landing
- `/tara-ev/:model` - TARA EV model detail page
- `/hatfield`, `/ocean-view`, `/long-pond`, `/pocono`, `/dover`, `/scranton-wilkes-barre`, `/raleigh`, `/south-bend`, `/gloucester-point`, `/bayville`, `/waretown`, `/orangeburg`, `/swanton`, `/lecanto`, `/rio-grande` - Dealership pages
- `/:state/:county/:town` - Pennsylvania municipality page (2,555 boroughs, townships, cities) e.g. `/pennsylvania/adams/gettysburg-borough`, `/pennsylvania/allegheny/pittsburgh-city`
- `/:state/:county` - County/equivalent landing page (3,235 US counties, parishes, boroughs, municipalities) e.g. `/south-carolina/abbeville`, `/louisiana/acadia`
- `/:state` - State landing page (50 US states)

## Inventory Sort Order
Carts are sorted by: **1) Has photo** (primary) → **2) New before Used** (secondary)
Score: `(hasImages ? 2 : 0) + (isUsed !== true ? 1 : 0)` — higher = earlier in list.
Price sort (`priceSortASC`) bypasses this when active.

## Image Handling
- Cart images: `https://s3.amazonaws.com/prod.docs.s3/carts/{filename}`
- Window stickers (Monroney PDFs): `https://s3.amazonaws.com/prod.docs.s3/cart-window-stickers/{cart._id}.pdf`
- On server startup: full inventory refresh seeds `inventoryStore` with all 500 carts
- Background fetch: carts missing images trigger individual DMS lookups after list responses
- Fallback image: TIGON "Images Coming Soon" placeholder on `onError`

## Cart Detail Page Features
- Image gallery with thumbnails
- New/Used badge (from `isUsed`), Street Legal badge, power/passenger/drivetrain/lift badges
- Price block with monthly payment (0% APR / 36 months)
- Call Now + Apply Now CTAs
- Share popover (Facebook, Instagram copy-link, Pinterest, Email, SMS)
- Collapsible accordions: Specifications, Battery/Engine, Details
- Details accordion order: Condition → Odometer → Power → Serial Number → VIN → Hours → Warranty
- Monroney window sticker (PDF rendered as canvas via pdfjs-dist v4, Download button below sticker)

## Taxonomy Catalog System
WooCommerce-like taxonomy/term system stored in PostgreSQL, linking DMS cart IDs to custom categories, tags, and labels.

### Database Tables
- `taxonomies` — taxonomy types (category, tag, custom) with slug, name, description
- `terms` — terms within a taxonomy with parent/child hierarchy, slug, SEO fields, sort_order
- `product_terms` — many-to-many assignments linking DMS cart `_id` (string) to term IDs
- `term_redirects` — slug change history for 301-style redirects

### Files
- `shared/catalog-schema.ts` — Zod types for all catalog entities + API responses
- `server/catalog-storage.ts` — DB CRUD for taxonomies, terms, product_terms; slug collision detection; redirect tracking
- `server/catalog-routes.ts` — Public API (`/api/catalog/*`) + Admin API (`/api/admin/catalog/*`); archive handler with pagination/sort; related products scoring (term overlap + make/model/power type matching)
- `client/src/components/taxonomy-badges.tsx` — Clickable term pills shown on cart detail pages
- `client/src/components/related-products.tsx` — Scored related products grid on cart detail pages
- `client/src/pages/catalog/taxonomy-archive.tsx` — Paginated archive page with breadcrumbs, child terms, SEO meta
- `client/src/pages/admin/catalog-admin.tsx` — Admin CRUD panel for taxonomies, terms, and product-term assignments
- `client/src/pages/county-page.tsx` — Shared template for all 3,235 county/equivalent pages
- `client/src/data/counties.ts` — 3,235 county records (name, state, population, area, slug) with COUNTY_MAP lookup

### Routes
- `/catalog/:taxonomySlug/:termSlug` — full taxonomy archive
- `/category/:termSlug` — shorthand for "category" taxonomy archive
- `/tag/:termSlug` — shorthand for "tag" taxonomy archive
- `/admin/catalog` — admin management panel (no auth gate — add middleware if needed)

### Related Products Scoring (server-side)
Candidates are carts sharing at least one term with the current cart. Score breakdown:
- Same make: +5
- Same model: +3
- Same power type (electric/gas): +1
- Per shared term: +2 (weighted by taxonomy, category > tag > custom)

## Policy Pages
12 policy pages at `/policy/:slug`, all sharing a single `client/src/pages/policy.tsx` template with a sticky sidebar nav.
Data lives in `client/src/data/policies.ts` (POLICIES array + POLICY_GROUPS).

| Category | Pages |
|----------|-------|
| POLICES | terms-and-conditions, return-policy, privacy-policy |
| SERVICE POLICES | delivery-policy, rental-policy, storage-policy |
| CONTENT POLICES | publishing-policy, feedback-policy, corrections-policy |
| WORK POLICES | diversity-policy, ethics-policy, staffing-report |

Footer redesigned to always-dark (#272b2f) with 4 policy columns, social icons (Facebook, X, Google, Pinterest, YouTube, Instagram, TikTok), payment icons (Visa, Discover, PayPal, Mastercard, eBay), bottom quick links, and copyright.

## Theme
Green primary (#22c55e range), dark mode default, Plus Jakarta Sans font

## Brand Colors
- TEKO EV: #c2410c
- TARA EV: #6d28d9
