# TIGON USA - Golf Cart Dealership Website

## Overview
A vehicle dealership website for TIGON USA that pulls inventory from the Tigon DMS API. Displays new and used golf carts with images, pricing, specifications, and "Call Now" CTAs.

## Architecture
- **Frontend**: React + TypeScript + Vite with Tailwind CSS + shadcn/ui
- **Backend**: Express.js proxy to Tigon DMS API with in-memory caching
- **No database needed** - all data comes from external DMS API

## Key Features
- Home page with hero, featured inventory, brands, and store locations
- Full inventory page with filters (condition, power type, brand, model, color, seating, drivetrain, location)
- Individual cart detail pages with image gallery, specs, battery/engine info, Monroney window sticker
- All CTAs are "Call Now" (tel:1-844-844-6638) AND "Apply Now" (0% financing: https://tigongolfcarts.com/apply-for-financing/)
- Dark/light theme toggle
- Responsive design
- Static brand pages for DENAGO (6 models), EVOLUTION (31 models), SWIFT EV (4 models), TEKO EV (5 models), and TARA EV (5 models) — never fetched from DMS
- Daily inventory refresh at 11 PM EST (scheduled), change detection via _id/vinNo/serialNo

## Condition Logic (DMS API Field: `isUsed`)
The **sole source of truth** for a cart's condition is the `isUsed` boolean from the DMS API payload:

| DMS Value | Condition | Badge | Price Label |
|-----------|-----------|-------|-------------|
| `isUsed: true` | **USED** | "Used" (secondary badge) | "Price" |
| `isUsed: false` | **NEW** | "New" (primary/green badge) | "MSRP" |
| `isUsed: null` / `undefined` | treated as **NEW** | "New" | "MSRP" |

Applied consistently in:
- `client/src/components/cart-card.tsx` — badge + MSRP/Price label
- `client/src/pages/cart-detail.tsx` — badge + Condition row in Details accordion
- `server/routes.ts` — sort order (new carts sorted first)
- Inventory filters use `isNew=true` / `isUsed=true` as DMS API query params (not cart attributes)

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
- `client/src/components/` - Header, Footer, CartCard, InventoryFilters, ThemeProvider, StaticVehiclePage, PdfSticker
- `client/src/data/` - denago-models.ts (6), evolution-models.ts (31), swift-ev-models.ts (4), teko-ev-models.ts (5), tara-ev-models.ts (5) — static data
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
- Live inventory grid (6 newest carts from DMS API)
- All CTAs: Call Now (red) + Apply for Financing + Browse Inventory

## Routes
- `/` - Home
- `/inventory` - Live DMS inventory with filters
- `/golfcart/:slug` - Individual cart detail (DMS)
- `/financing` - Financing page
- `/denago` - DENAGO brand landing (6 models: City, Nomad, Nomad XL, Rover XL, Rover XL6, Rover XXL)
- `/denago/:model` - DENAGO model detail page
- `/evolution` - EVOLUTION brand landing (31 models grouped by series)
- `/evolution/:model` - EVOLUTION model detail page
- `/swift-ev` - SWIFT EV brand landing (4 models: Mach 4, Mach 4E, Mach 6, Mach 6E)
- `/swift-ev/:model` - SWIFT EV model detail page
- `/teko-ev` - TEKO EV brand landing (5 models: Turbolite, Turbo, Trophy, Trophy Plus, Triumph)
- `/teko-ev/:model` - TEKO EV model detail page
- `/tara-ev` - TARA EV brand landing (5 models)
- `/tara-ev/:model` - TARA EV model detail page
- `/:state` - State landing page (50 US states, e.g. `/florida`, `/south-carolina`, `/new-york`)

## S3 Image URLs
- Cart images: `https://s3.amazonaws.com/prod.docs.s3/carts/{filename}`
- Window stickers (Monroney PDFs): `https://s3.amazonaws.com/prod.docs.s3/cart-window-stickers/{cart._id}.pdf`

## Cart Detail Page Features
- Image gallery with thumbnails
- New/Used badge, Street Legal badge, power/passenger/drivetrain/lift badges
- Price block with monthly payment (0% APR / 48 months)
- Call Now + Apply Now CTAs
- Share popover (Facebook, Instagram copy-link, Pinterest, Email, SMS)
- Collapsible accordions: Specifications, Battery/Engine, Details
- Details accordion order: Condition → Odometer → Power → Serial Number → VIN → Hours → Warranty
- Monroney window sticker (PDF rendered as canvas via pdfjs-dist v4, Download button below sticker)

## Theme
Green primary (#22c55e range), dark mode default, Plus Jakarta Sans font
