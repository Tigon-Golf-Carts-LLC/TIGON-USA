# TIGON USA - Golf Cart Dealership Website

## Overview
This project is a vehicle dealership website for TIGON USA, designed to showcase new and used golf carts. It integrates with the Tigon DMS API to display inventory with images, pricing, specifications, and calls to action. The primary goal is to enhance TIGON USA's online presence, drive sales inquiries, and provide a comprehensive platform for customers to browse and learn about golf carts. The website features extensive SEO-optimized landing pages for states, counties, and municipalities to maximize market reach and visibility.

## User Preferences
I want iterative development. I want detailed explanations. Ask before making major changes. Do not make changes to the folder `client/src/data/`. Do not make changes to the files related to policy pages data or static brand data (e.g., `denago-models.ts`, `evolution-models.ts`, `policies.ts`).

## System Architecture
The website is built with a React, TypeScript, and Vite frontend utilizing Tailwind CSS and shadcn/ui for a modern, responsive user interface. The backend uses Express.js as a proxy to the Tigon DMS API, incorporating in-memory caching for performance and a PostgreSQL database for managing taxonomy and catalog data.

**Key Features:**
- **Inventory Management:** Displays new and used golf carts with detailed pages, including image galleries, specifications, and Monroney window stickers.
- **Search & Filtering:** Comprehensive filtering options for inventory by condition, power type, brand, model, color, seating, drivetrain, and location.
- **Brand Pages:** Static pages for key brands (DENAGO, EVOLUTION, SWIFT EV, TEKO EV, TARA EV) and additional placeholder brand pages.
- **Location-Based Content:** Features 14 dealership location pages and extensive SEO-optimized landing pages for 50 states, 3,235 counties, and 22,361+ municipality pages across all 50 states plus DC and Puerto Rico. Municipality pages live at `/{state}/{county}/{town}` and are active for: PA (2,555), MO (938), MN (855), IL (1,296), IA (941), NY (933), KS (625), NJ (567), IN (567), NC (548), GA (537), MI (533), AR (500), ME (482), CA (482), AL (464), FL (408), NE (528), MA (351), LA (304), CO (271), SC (255), VT (247), VA (189), ID (199), CT (169), HI (162), MD (157), AK (148), MS (300), MT (128), NV (19), NH (234), NM (106), ND (355), OH (925), OK (597), OR (241), SD (310), TN (345), TX (1,225), UT (255), WA (281), WV (230), WI (214), WY (99), DC (1), PR (78), AZ (91), DE (77), RI (39).
- **Condition Logic:** Carts are classified as "USED" if `isUsed === true` from DMS or if the `cartType.year` is less than the current year, ensuring accurate display regardless of DMS data inconsistencies.
- **Calls to Action (CTAs):** Prominent "Call Now" and "Apply Now" buttons throughout the site.
- **Theming:** Dark mode by default with a green primary color scheme, and specific brand colors.
- **Taxonomy Catalog System:** A PostgreSQL-based system for categorizing inventory using custom taxonomies and terms, enabling advanced filtering and related product recommendations.
- **Image Handling:** Utilizes S3 for cart images and window stickers, with background fetching for missing images and a fallback placeholder.
- **Policy Pages:** A dedicated section for various company policies, designed with a consistent template and sticky navigation.
- **Inventory Sort Order:** Carts are primarily sorted by the presence of a photo and then by "New before Used".

**Technical Implementations:**
- **Frontend:** React + TypeScript + Vite, Tailwind CSS + shadcn/ui.
- **Backend:** Express.js for API proxy, in-memory caching.
- **Database:** PostgreSQL for taxonomy catalog (taxonomies, terms, product assignments, redirects).
- **Scheduled Tasks:** Daily inventory refresh at 11 PM EST and on server boot, with background image fetching.
- **Monroney Sticker:** PDFs rendered as canvas using `pdfjs-dist`.
- **Related Products Scoring:** Server-side logic to recommend products based on shared terms, make, model, and power type.
- **SEO:** Server-side meta tag injection (`server/meta-injection.ts`) for every page type. Express rewrites `<title>`, `<meta name="description">`, `<meta property="og:title">`, `<meta property="og:description">`, `<meta property="og:url">`, and `<link rel="canonical">` on every request before serving HTML — so Google reads unique, accurate tags in raw source. Covers home, inventory, product (`/golfcart/:slug`), brand, brand-model, dealership, state (52 entries), county, and town pages. All descriptions include "golf carts" and the location. Cart lookup uses the in-memory inventory store via `getCartMetaBySlug()` exported from `server/routes.ts`.

## External Dependencies
- **Tigon DMS API:**
    - `https://api.tigondms.com/wp-website` (Base URL)
    - `POST /get-carts` (Paginated inventory with filters)
    - `POST /get-cart-by-id` (Single cart details)
    - `GET /tigon-stores` (Store locations)
    - `POST /get-cart-models` (Models by make)
    - `POST /get-cart-colors` (Colors by make)
- **PostgreSQL:** Used for taxonomy catalog data.
- **AWS S3:** For storing cart images and Monroney window sticker PDFs.
- **Google Maps:** Embedded for locations on state and dealership pages.
- **pdfjs-dist:** For rendering PDF window stickers on cart detail pages.