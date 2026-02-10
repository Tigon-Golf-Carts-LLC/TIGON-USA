/**
 * TIGON USA — Inventory Mapping Code Reference
 * ==============================================
 * This file documents all the code used to map, transform,
 * and display inventory data from the Tigon DMS API.
 *
 * API Base URL: https://api.tigondms.com/wp-website
 *
 * Sections:
 *   1. Data Schemas (Zod types for all inventory objects)
 *   2. Server-Side Cache & API Proxy (Express routes)
 *   3. Slug URL Generation (SEO-friendly URLs)
 *   4. Frontend Utility Functions (image URLs, titles, pricing)
 *   5. Cart Card Component (inventory listing display)
 *   6. Cart Detail Page (full vehicle page)
 *   7. Inventory Filters (search & filter system)
 *   8. Sitemap Generation (dynamic XML sitemap)
 */


// ============================================================
// SECTION 1: DATA SCHEMAS
// File: shared/schema.ts
// These Zod schemas define the shape of all inventory data
// flowing between the DMS API, backend, and frontend.
// ============================================================

import { z } from "zod";

export const CartTypeSchema = z.object({
  make: z.string().optional().nullable(),
  model: z.string().optional().nullable(),
  year: z.string().optional().nullable(),
});

export const CartAttributesSchema = z.object({
  cartColor: z.string().optional().nullable(),
  seatColor: z.string().optional().nullable(),
  driveTrain: z.string().optional().nullable(),
  tireRimSize: z.string().optional().nullable(),
  tireType: z.string().optional().nullable(),
  hasSoundSystem: z.boolean().optional().nullable(),
  isLifted: z.boolean().optional().nullable(),
  hasHitch: z.boolean().optional().nullable(),
  hasExtendedTop: z.boolean().optional().nullable(),
  passengers: z.string().optional().nullable(),
});

export const BatterySchema = z.object({
  year: z.string().optional().nullable(),
  brand: z.string().optional().nullable(),
  type: z.string().optional().nullable(),
  serialNo: z.string().optional().nullable(),
  ampHours: z.string().optional().nullable(),
  batteryVoltage: z.string().optional().nullable(),
  packVoltage: z.string().optional().nullable(),
  warrantyLength: z.string().optional().nullable(),
  isDC: z.boolean().optional().nullable(),
});

export const EngineSchema = z.object({
  make: z.string().optional().nullable(),
  horsepower: z.string().optional().nullable(),
  stroke: z.string().optional().nullable(),
});

export const CartLocationSchema = z.object({
  locationId: z.string().optional().nullable(),
  locationDescription: z.string().optional().nullable(),
  latestStoreId: z.string().optional().nullable(),
});

export const TitleSchema = z.object({
  isStreetLegal: z.boolean().optional().nullable(),
  isTitleInPossession: z.boolean().optional().nullable(),
  storeID: z.string().optional().nullable(),
});

export const CartSchema = z.object({
  _id: z.string(),
  cartType: CartTypeSchema.optional().nullable(),
  retailPrice: z.number().optional().nullable(),
  isElectric: z.boolean().optional().nullable(),
  isUsed: z.boolean().optional().nullable(),
  cartAttributes: CartAttributesSchema.optional().nullable(),
  battery: BatterySchema.optional().nullable(),
  engine: EngineSchema.optional().nullable(),
  cartLocation: CartLocationSchema.optional().nullable(),
  serialNo: z.string().optional().nullable(),
  vinNo: z.string().optional().nullable(),
  title: TitleSchema.optional().nullable(),
  warrantyLength: z.string().optional().nullable(),
  odometer: z.any().optional().nullable(),
  hour: z.any().optional().nullable(),
  imageUrls: z.array(z.string()).optional().nullable(),
  internalCartImageUrls: z.array(z.string()).optional().nullable(),
  status: z.string().optional().nullable(),
});

export const StoreSchema = z.object({
  _id: z.string(),
  storeId: z.string(),
  name: z.string(),
  address: z.object({
    address1: z.string().optional(),
    address2: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    postalCode: z.string().optional(),
    country: z.string().optional(),
  }),
});

export const CartsResponseSchema = z.object({
  carts: z.array(CartSchema),
  totalCarts: z.number(),
});

export const CartModelSchema = z.object({
  _id: z.string(),
  label: z.string(),
  makeKey: z.string(),
  recordOrder: z.number().optional(),
  key: z.string().optional(),
});

export const CartColorSchema = z.object({
  color: z.string(),
});

export const GetCartsRequestSchema = z.object({
  pageNumber: z.number().default(0),
  pageSize: z.number().default(20),
  searchText: z.string().optional(),
  priceSortASC: z.boolean().optional(),
  isNew: z.boolean().optional(),
  isUsed: z.boolean().optional(),
  isElectric: z.boolean().optional(),
  isGas: z.boolean().optional(),
  isStreetLegal: z.boolean().optional(),
  isNotStreetLegal: z.boolean().optional(),
  isLifted: z.boolean().optional(),
  isNotLifted: z.boolean().optional(),
  makes: z.array(z.string()).optional(),
  models: z.array(z.string()).optional(),
  colors: z.array(z.string()).optional(),
  seats: z.array(z.string()).optional(),
  driveTrain: z.array(z.string()).optional(),
  batteryType: z.array(z.string()).optional(),
  storeIds: z.array(z.string()).optional(),
});

export type Cart = z.infer<typeof CartSchema>;
export type Store = z.infer<typeof StoreSchema>;
export type CartsResponse = z.infer<typeof CartsResponseSchema>;
export type CartModel = z.infer<typeof CartModelSchema>;
export type CartColor = z.infer<typeof CartColorSchema>;
export type GetCartsRequest = z.infer<typeof GetCartsRequestSchema>;


// ============================================================
// SECTION 2: SERVER-SIDE CACHE & API PROXY
// File: server/routes.ts
// The Express backend proxies all DMS API calls and caches
// responses until the next 11:00 PM EST daily refresh.
// ============================================================

const DMS_BASE_URL = "https://api.tigondms.com/wp-website";

const cache = new Map<string, { data: any; expiry: number }>();

/**
 * Calculates the next 11:00 PM EST timestamp.
 * All cached data expires at this time daily.
 */
function getNextRefreshTime(): number {
  const now = new Date();
  const estOffset = -5;
  const utcHour = now.getUTCHours();
  const utcMinute = now.getUTCMinutes();
  const estHour = (utcHour + estOffset + 24) % 24;

  const target = new Date(now);
  const targetUTCHour = (23 - estOffset + 24) % 24;
  target.setUTCHours(targetUTCHour, 0, 0, 0);

  if (estHour > 23 || (estHour === 23 && utcMinute >= 0)) {
    target.setUTCDate(target.getUTCDate() + 1);
  }

  if (target.getTime() <= now.getTime()) {
    target.setUTCDate(target.getUTCDate() + 1);
  }

  return target.getTime();
}

function getMsUntilRefresh(): number {
  return Math.max(getNextRefreshTime() - Date.now(), 60_000);
}

function getCached(key: string): any | null {
  const entry = cache.get(key);
  if (entry && Date.now() < entry.expiry) {
    return entry.data;
  }
  cache.delete(key);
  return null;
}

function setCache(key: string, data: any) {
  cache.set(key, { data, expiry: getNextRefreshTime() });
}

/**
 * Generic DMS API fetcher.
 * GET requests have no body; POST requests send JSON.
 */
async function fetchDMS(endpoint: string, body?: any): Promise<any> {
  const url = `${DMS_BASE_URL}${endpoint}`;
  const options: RequestInit = {
    method: body ? "POST" : "GET",
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined,
  };

  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`DMS API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}


// --- API ROUTE: GET /api/stores ---
// Proxies: GET /tigon-stores
// Returns all Tigon dealership store locations.
async function getStores() {
  const cached = getCached("stores");
  if (cached) return cached;
  const data = await fetchDMS("/tigon-stores");
  setCache("stores", data);
  return data;
}


// --- API ROUTE: GET /api/carts ---
// Proxies: POST /get-carts
// Accepts query params for filtering, pagination, sorting.
// Query params mapped to POST body:
//   pageNumber, pageSize, searchText, priceSortASC,
//   isNew, isUsed, isElectric, isGas, isStreetLegal, isLifted,
//   makes (comma-separated), models, colors, seats, driveTrain, storeIds
async function getCarts(queryParams: Record<string, any>) {
  const body: any = {};

  const pageNumber = parseInt(queryParams.pageNumber) || 0;
  const pageSize = parseInt(queryParams.pageSize) || 20;
  body.pageNumber = pageNumber;
  body.pageSize = Math.min(pageSize, 100);

  if (queryParams.searchText) body.searchText = queryParams.searchText;
  if (queryParams.priceSortASC !== undefined) body.priceSortASC = queryParams.priceSortASC === "true";
  if (queryParams.isNew === "true") body.isNew = true;
  if (queryParams.isUsed === "true") body.isUsed = true;
  if (queryParams.isElectric === "true") body.isElectric = true;
  if (queryParams.isGas === "true") body.isGas = true;
  if (queryParams.isStreetLegal === "true") body.isStreetLegal = true;
  if (queryParams.isLifted === "true") body.isLifted = true;

  // Makes: comma-separated brand names → lowercased with underscores
  // Example: "Club Car" → "club_car"
  if (queryParams.makes) body.makes = queryParams.makes.split(",").map((m: string) => m.toLowerCase().replace(/[^a-z0-9]/g, "_"));
  if (queryParams.models) body.models = queryParams.models.split(",").map((m: string) => m.toLowerCase());
  if (queryParams.colors) body.colors = queryParams.colors.split(",").map((c: string) => c.toLowerCase());
  if (queryParams.seats) body.seats = queryParams.seats.split(",").map((s: string) => s.toLowerCase());
  if (queryParams.driveTrain) body.driveTrain = queryParams.driveTrain.split(",").map((d: string) => d.toLowerCase());
  if (queryParams.storeIds) body.storeIds = queryParams.storeIds.split(",");

  const cacheKey = `carts:${JSON.stringify(body)}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const data = await fetchDMS("/get-carts", body);
  setCache(cacheKey, data);
  return data;
}


// --- API ROUTE: GET /api/cart/:id ---
// Proxies: POST /get-cart-by-id
// Returns a single cart by its MongoDB _id.
async function getCartById(cartId: string) {
  const cacheKey = `cart:${cartId}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const data = await fetchDMS("/get-cart-by-id", { cartId });
  setCache(cacheKey, data);
  return data;
}


// --- API ROUTE: POST /api/cart-models ---
// Proxies: POST /get-cart-models
// Body: { makeKeys: ["denago", "evolution"] }
// Returns models available for the given makes.
async function getCartModels(makeKeys: string[]) {
  const cacheKey = `models:${makeKeys.sort().join(",")}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const data = await fetchDMS("/get-cart-models", { makeKeys });
  setCache(cacheKey, data);
  return data;
}


// --- API ROUTE: POST /api/cart-colors ---
// Proxies: POST /get-cart-colors
// Body: { makeKeys: ["denago"] }
// Returns available colors for the given makes.
async function getCartColors(makeKeys: string[]) {
  const cacheKey = `colors:${makeKeys.sort().join(",")}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const data = await fetchDMS("/get-cart-colors", { makeKeys });
  setCache(cacheKey, data);
  return data;
}


// --- API ROUTE: GET /api/brands ---
// No direct DMS endpoint — derived from all inventory.
// Fetches all carts (pageSize=500) and extracts unique makes.
// Brand key format: lowercase with underscores (e.g., "club_car").
async function getBrands() {
  const cached = getCached("brands");
  if (cached) return cached;

  const data = await fetchDMS("/get-carts", { pageNumber: 0, pageSize: 500 });
  const carts = data?.carts || [];
  const makeMap = new Map<string, string>();

  for (const cart of carts) {
    const make = cart?.cartType?.make;
    if (make && typeof make === "string" && make.trim()) {
      const key = make.toLowerCase().replace(/[^a-z0-9]/g, "_");
      if (!makeMap.has(key)) {
        makeMap.set(key, make);
      }
    }
  }

  const brands = Array.from(makeMap.entries())
    .map(([key, label]) => ({ key, label }))
    .sort((a, b) => a.label.localeCompare(b.label));

  setCache("brands", brands);
  return brands;
}


// --- API ROUTE: POST /api/featured-carts ---
// Proxies: POST /get-featured-carts
// Body: { key: "national" }
// Returns featured/promoted carts.
async function getFeaturedCarts(key: string = "national") {
  const cacheKey = `featured:${key}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const data = await fetchDMS("/get-featured-carts", { key });
  setCache(cacheKey, data);
  return data;
}


// ============================================================
// SECTION 3: SLUG URL GENERATION
// File: server/routes.ts (getSlugMap function)
// Builds SEO-friendly URLs for every cart in inventory.
// Format: /golfcart/{make}-{model}-{color}-{city}-{state}-{country}
// Duplicates get -01, -02 suffixes.
// ============================================================

async function getSlugMap(): Promise<{ slugToId: Record<string, string>; idToSlug: Record<string, string> }> {
  const cached = getCached("slugMap");
  if (cached) return cached;

  const [cartsData, storesData] = await Promise.all([
    fetchDMS("/get-carts", { pageNumber: 0, pageSize: 500 }),
    fetchDMS("/tigon-stores"),
  ]);

  const carts = cartsData?.carts || [];
  const stores: any[] = storesData || [];

  // Map store IDs to store objects for location lookup
  const storeMap = new Map<string, any>();
  for (const store of stores) {
    if (store.storeId) storeMap.set(store.storeId, store);
  }

  /**
   * Converts a string to a URL-safe slug part.
   * - Lowercases everything
   * - Replaces non-alphanumeric characters with hyphens
   * - Trims leading/trailing hyphens
   */
  const toSlugPart = (str: string): string => {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const slugToId: Record<string, string> = {};
  const idToSlug: Record<string, string> = {};
  const slugCounts: Record<string, number> = {};

  for (const cart of carts) {
    // Extract cart properties for slug
    const make = cart?.cartType?.make || "";
    const model = cart?.cartType?.model || "";
    const color = cart?.cartAttributes?.cartColor || "";

    // Get store location for the cart
    const storeId = cart?.cartLocation?.locationId || cart?.cartLocation?.latestStoreId || "";
    const store = storeMap.get(storeId);
    const city = store?.address?.city || "";
    const state = store?.address?.state || "";
    const country = store?.address?.country || "USA";

    // Build slug from parts: make-model-color-city-state-country
    const parts = [make, model, color, city, state, country]
      .map(toSlugPart)
      .filter(Boolean);

    const baseSlug = parts.length > 0 ? parts.join("-") : `cart-${cart._id}`;

    // Handle duplicate slugs by appending -01, -02, etc.
    let finalSlug: string;
    if (slugCounts[baseSlug] === undefined) {
      slugCounts[baseSlug] = 0;
      finalSlug = baseSlug;
    } else {
      slugCounts[baseSlug]++;
      const modifier = String(slugCounts[baseSlug]).padStart(2, "0");
      finalSlug = `${baseSlug}-${modifier}`;
    }

    // Build bidirectional lookup maps
    slugToId[finalSlug] = cart._id;
    idToSlug[cart._id] = finalSlug;
  }

  const result = { slugToId, idToSlug };
  setCache("slugMap", result);
  return result;
}


// ============================================================
// SECTION 4: FRONTEND UTILITY FUNCTIONS
// File: client/src/lib/constants.ts
// Shared constants and helper functions for display.
// ============================================================

const PHONE_NUMBER = "1-844-844-6638";
const PHONE_TEL = "tel:1-844-844-6638";
const S3_CARTS_URL = "https://s3.amazonaws.com/prod.docs.s3/carts/";
const COMING_SOON_IMAGE = "https://tigongolfcarts.com/wp-content/uploads/2024/11/TIGON-GOLF-CARTS-IMAGES-COMING-SOON.jpg";

const STATE_ABBREVIATIONS: Record<string, string> = {
  "Pennsylvania": "PA",
  "New Jersey": "NJ",
  "Delaware": "DE",
  "North Carolina": "NC",
  "Indiana": "IN",
  "Virginia": "VA",
  "Maryland": "MD",
  "New York": "NY",
  "Connecticut": "CT",
  "Massachusetts": "MA",
  "Rhode Island": "RI",
  "Vermont": "VT",
  "New Hampshire": "NH",
  "Maine": "ME",
  "Florida": "FL",
  "Ohio": "OH",
  "Georgia": "GA",
  "South Carolina": "SC",
  "Tennessee": "TN",
  "Kentucky": "KY",
  "West Virginia": "WV",
  "Alabama": "AL",
  "Mississippi": "MS",
  "Louisiana": "LA",
  "Texas": "TX",
  "California": "CA",
  "Arizona": "AZ",
  "Colorado": "CO",
  "Michigan": "MI",
  "Illinois": "IL",
  "Wisconsin": "WI",
  "Minnesota": "MN",
  "Iowa": "IA",
  "Missouri": "MO",
  "Arkansas": "AR",
  "Oklahoma": "OK",
  "Kansas": "KS",
  "Nebraska": "NE",
};

/**
 * Formats a numeric price for display.
 * Returns "Call for Price" if no price is set.
 * Example: 12999.99 → "$12,999.99"
 */
function formatPrice(price: number | null | undefined): string {
  if (!price) return "Call for Price";
  return "$" + price.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Gets the primary image URL for a cart.
 * Prepends the S3 bucket base URL to the first image filename.
 * Falls back to a "Coming Soon" placeholder if no images exist.
 */
function getCartImageUrl(imageUrls: string[] | null | undefined): string {
  if (imageUrls && imageUrls.length > 0) {
    return S3_CARTS_URL + imageUrls[0];
  }
  return COMING_SOON_IMAGE;
}

/**
 * Gets ALL image URLs for a cart (used on detail page gallery).
 * Each filename is prepended with the S3 base URL.
 */
function getAllCartImages(imageUrls: string[] | null | undefined): string[] {
  if (imageUrls && imageUrls.length > 0) {
    return imageUrls.map((url) => S3_CARTS_URL + url);
  }
  return [COMING_SOON_IMAGE];
}

/**
 * Builds a display title from make, model, and color.
 * Examples:
 *   ("Denago", "Nomad XL", "Gray") → "Denago Nomad XL Gray"
 *   ("Evolution", null, "Blue")     → "Evolution Blue"
 *   (null, null, null)              → "Golf Cart"
 */
function buildCartTitle(
  make: string | null | undefined,
  model: string | null | undefined,
  color: string | null | undefined
): string {
  const parts: string[] = [];
  if (make && model) {
    parts.push(`${make} ${model}`);
  } else if (make) {
    parts.push(make);
  } else if (model) {
    parts.push(model);
  }
  if (color) {
    parts.push(color);
  }
  return parts.join(" ") || "Golf Cart";
}


// ============================================================
// SECTION 5: CART CARD COMPONENT
// File: client/src/components/cart-card.tsx
// Renders an individual cart listing in the inventory grid.
// ============================================================

/**
 * CartCard component maps raw API data to display elements:
 *
 *   cart.cartType.make           → Title part 1
 *   cart.cartType.model          → Title part 2
 *   cart.cartAttributes.cartColor→ Title part 3
 *   cart.retailPrice             → Formatted price ("$X,XXX.XX" or "Call for Price")
 *   cart.isUsed                  → "Used" or "New" badge
 *   cart.isElectric              → "Electric" or "Gas" badge + icon
 *   cart.title.isStreetLegal     → "Street Legal" badge (if true)
 *   cart.cartAttributes.passengers → Passenger count display
 *   cart.cartType.year           → Year display
 *   cart.imageUrls[0]            → Primary image (prepend S3 URL)
 *   slug (from slug map)         → URL: /golfcart/{slug}
 *
 * Image Error Handling:
 *   If the S3 image fails to load (onError), falls back to
 *   the "Coming Soon" placeholder image.
 */


// ============================================================
// SECTION 6: CART DETAIL PAGE — DATA MAPPING
// File: client/src/pages/cart-detail.tsx
// Full vehicle detail page with image gallery, specs, and CTAs.
// ============================================================

/**
 * Cart Detail page maps the full cart object:
 *
 * HEADER:
 *   cart.cartType.year                    → Year label
 *   buildCartTitle(make, model, color)    → Page title (h1)
 *   store.address.city + state abbrev     → Location display
 *   store.name                            → Store name
 *
 * BADGES:
 *   cart.isUsed                           → "Used" / "New"
 *   cart.isElectric                       → "Electric" / "Gas"
 *   cart.cartAttributes.passengers        → Passenger count
 *   cart.cartAttributes.driveTrain        → Drivetrain type
 *   cart.cartAttributes.isLifted          → "Lifted" badge
 *
 * PRICING:
 *   cart.retailPrice                      → Formatted price
 *   cart.retailPrice / 48                 → Monthly payment (0% APR / 48 months)
 *
 * IMAGE GALLERY:
 *   cart.imageUrls[]                      → All images (each prepended with S3 URL)
 *   Thumbnail strip below main image for navigation
 *
 * SPECIFICATIONS TAB:
 *   cart.cartType.make                    → Make
 *   cart.cartType.model                   → Model
 *   cart.cartType.year                    → Year
 *   cart.cartAttributes.cartColor         → Color
 *   cart.cartAttributes.seatColor         → Seat Color
 *   cart.cartAttributes.passengers        → Passengers
 *   cart.cartAttributes.driveTrain        → Drivetrain
 *   cart.cartAttributes.tireType          → Tires
 *   cart.cartAttributes.tireRimSize       → Rim Size (appends ")
 *   cart.title.isStreetLegal              → Street Legal (Yes/No)
 *   cart.cartAttributes.hasSoundSystem    → Sound System (Yes/No)
 *   cart.cartAttributes.isLifted          → Lift Kit (Yes/No)
 *   cart.cartAttributes.hasHitch          → Receiver Hitch (Yes/No)
 *   cart.cartAttributes.hasExtendedTop    → Extended Top (Yes/No)
 *
 * BATTERY TAB (if electric):
 *   cart.battery.type                     → Battery Type
 *   cart.battery.brand                    → Brand
 *   cart.battery.year                     → Battery Year
 *   cart.battery.ampHours                 → Capacity (Ah)
 *   cart.battery.packVoltage              → Pack Voltage (V)
 *   cart.battery.batteryVoltage           → Cell Voltage (V)
 *   cart.battery.warrantyLength           → Battery Warranty
 *
 * ENGINE TAB (if gas):
 *   cart.engine.make                      → Engine
 *   cart.engine.horsepower                → Horsepower (HP)
 *   cart.engine.stroke                    → Stroke
 *
 * DETAILS TAB:
 *   cart.isUsed                           → Condition (New/Used)
 *   cart.isElectric                       → Power (Electric/Gas)
 *   cart.vinNo                            → VIN
 *   cart.serialNo                         → Serial Number
 *   cart.odometer                         → Odometer
 *   cart.hour                             → Hours
 *   cart.warrantyLength                   → Warranty
 *
 * CTAs:
 *   "Call Now" button                     → tel:1-844-844-6638
 *   "Apply Now - 0% Financing" button     → links to /financing page
 */


// ============================================================
// SECTION 7: INVENTORY FILTERS
// File: client/src/components/inventory-filters.tsx
// Filter state and how filters map to API query params.
// ============================================================

interface FilterState {
  searchText: string;         // → query param: searchText
  isNew: boolean;             // → query param: isNew=true
  isUsed: boolean;            // → query param: isUsed=true
  isElectric: boolean;        // → query param: isElectric=true
  isGas: boolean;             // → query param: isGas=true
  isStreetLegal: boolean;     // → query param: isStreetLegal=true
  isLifted: boolean;          // → query param: isLifted=true
  makes: string[];            // → query param: makes=denago,evolution (comma-separated)
  models: string[];           // → query param: models=nomad,nomad-xl (comma-separated)
  colors: string[];           // → query param: colors=gray,blue (comma-separated)
  storeIds: string[];         // → query param: storeIds=id1,id2 (comma-separated)
  seats: string[];            // → query param: seats=4,6 (comma-separated)
  driveTrain: string[];       // → query param: driveTrain=4wd,2wd (comma-separated)
  priceSortASC: boolean | null; // → query param: priceSortASC=true/false
}

/**
 * Filter → API mapping flow:
 *
 * 1. User selects filters in the sidebar UI
 * 2. FilterState is updated via React state
 * 3. buildQueryParams() converts FilterState to URL query string
 * 4. useQuery fetches /api/carts?{queryString}
 * 5. Express backend converts query params to POST body for DMS API
 * 6. DMS API returns filtered, paginated results
 *
 * Dynamic filter options:
 *   - Brands: fetched from GET /api/brands (derived from all inventory)
 *   - Models: fetched from POST /api/cart-models when brands are selected
 *   - Colors: fetched from POST /api/cart-colors when brands are selected
 *   - Stores: fetched from GET /api/stores
 *
 * Make key transformation:
 *   Display label "Club Car" → API key "club_car"
 *   brands.find(b => b.label === selectedMake).key
 */


// ============================================================
// SECTION 8: SITEMAP GENERATION
// File: server/routes.ts (GET /sitemap.xml)
// Generates a dynamic XML sitemap from all inventory slugs.
// ============================================================

/**
 * Sitemap structure:
 *
 * Static pages (always included):
 *   /                  → priority 1.0, changefreq weekly
 *   /inventory         → priority 0.9, changefreq weekly
 *   /financing         → priority 0.8, changefreq monthly
 *
 * Dynamic cart pages (from slug map):
 *   /golfcart/{slug}   → priority 0.9, changefreq weekly
 *
 * Total URLs: ~503+ (3 static + ~500 inventory slugs)
 * Content-Type: application/xml; charset=utf-8
 */
