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
- Individual cart detail pages with image gallery, specs, battery/engine info
- All CTAs are "Call Now" (tel:1-844-844-6638) AND "Apply Now" (0% financing: https://tigongolfcarts.com/apply-for-financing/)
- Dark/light theme toggle
- Responsive design
- Static brand pages for DENAGO (6 models), EVOLUTION (31 models), SWIFT EV (4 models), TEKO EV (5 models), and TARA EV (5 models) — never fetched from DMS
- Daily inventory refresh at 11 PM EST (scheduled), change detection via _id/vinNo/serialNo

## External API (Tigon DMS)
Base URL: `https://api.tigondms.com/wp-website`
- `POST /get-carts` - paginated inventory with filters
- `POST /get-cart-by-id` - single cart details
- `GET /tigon-stores` - store locations
- `POST /get-cart-models` - models by make
- `POST /get-cart-colors` - colors by make

## Project Structure
- `client/src/pages/` - Home, Inventory, CartDetail, Financing, NotFound
- `client/src/pages/brands/` - denago.tsx, evolution.tsx, swift-ev.tsx (brand landings), denago-model.tsx, evolution-model.tsx, swift-ev-model.tsx (detail pages)
- `client/src/components/` - Header, Footer, CartCard, InventoryFilters, ThemeProvider, StaticVehiclePage
- `client/src/data/` - denago-models.ts (6 models), evolution-models.ts (31 models), swift-ev-models.ts (4 models) — static data
- `client/src/lib/constants.ts` - shared constants, helpers (PHONE_NUMBER, PHONE_TEL, etc.)
- `server/routes.ts` - API proxy routes with caching, scheduled refresh at 11 PM EST
- `shared/schema.ts` - TypeScript types/Zod schemas for DMS data
- `client/public/assets/denago/` - 6 model images
- `client/public/assets/evolution/` - 29 model images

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

## S3 Image URLs
Cart images: `https://s3.amazonaws.com/prod.docs.s3/carts/{filename}`

## Theme
Green primary (#22c55e range), dark mode default, Plus Jakarta Sans font
