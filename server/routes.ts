import type { Express } from "express";
import { createServer, type Server } from "http";
import { registerCatalogRoutes } from "./catalog-routes";
import { catalogStorage } from "./catalog-storage";
import {
  getAllStateSitemapInfo,
  getStateSitemapBatch,
  buildUrlsetXml,
  buildSitemapIndexXml,
} from "./sitemap-generator";

const DMS_BASE_URL = "https://api.tigondms.com/wp-website";
const S3_BASE = "https://s3.amazonaws.com/prod.docs.s3/carts/";

const cache = new Map<string, { data: any; expiry: number }>();

// Persistent inventory store — keyed by _id for change detection
const inventoryStore = new Map<string, {
  _id: string;
  vinNo?: string;
  serialNo?: string;
  imageUrls: string[];
  data: any;
  lastSeen: number;
  lastChanged: number;
}>();

let lastInventoryRefresh = 0;

function getNextRefreshTime(): number {
  const now = new Date();
  // 11 PM EST = 04:00 UTC (EST is UTC-5)
  const targetUTCHour = 4; // 23 - (-5) = 28 % 24 = 4
  const target = new Date(now);
  target.setUTCHours(targetUTCHour, 0, 0, 0);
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

function clearAllInventoryCaches() {
  Array.from(cache.keys()).forEach((key) => {
    if (
      key.startsWith("cartsBulk:") ||
      key.startsWith("cart:") ||
      key === "brands" ||
      key === "slugMap" ||
      key === "sitemapCarts"
    ) {
      cache.delete(key);
    }
  });
}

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

function sortCartsImageFirst(carts: any[]): any[] {
  return [...carts].sort((a, b) => {
    // CONDITION: isUsed === true OR year < current year → USED
    // Sort priority: images first (primary), then new before used (secondary)
    const CY = new Date().getFullYear();
    const aYear = a.cartType?.year ? Number(a.cartType.year) : null;
    const bYear = b.cartType?.year ? Number(b.cartType.year) : null;
    const aIsUsed = a.isUsed === true || (aYear !== null && aYear < CY);
    const bIsUsed = b.isUsed === true || (bYear !== null && bYear < CY);
    const aIsNew = !aIsUsed;
    const bIsNew = !bIsUsed;
    const aHasImages = Array.isArray(a.imageUrls) && a.imageUrls.length > 0;
    const bHasImages = Array.isArray(b.imageUrls) && b.imageUrls.length > 0;

    const aScore = (aHasImages ? 2 : 0) + (aIsNew ? 1 : 0);
    const bScore = (bHasImages ? 2 : 0) + (bIsNew ? 1 : 0);

    return bScore - aScore;
  });
}

// ── Inventory refresh & change detection ─────────────────────────────────────

async function refreshInventory(): Promise<{ added: number; updated: number; removed: number; total: number }> {
  console.log("[inventory] Starting scheduled refresh from DMS...");
  const startTime = Date.now();

  let allCarts: any[] = [];
  try {
    const data = await fetchDMS("/get-carts", { pageNumber: 0, pageSize: 500 });
    allCarts = data?.carts || [];
  } catch (err: any) {
    console.error("[inventory] Failed to fetch carts from DMS:", err.message);
    throw err;
  }

  let added = 0;
  let updated = 0;
  const seenIds = new Set<string>();

  for (const cart of allCarts) {
    const id: string = cart._id;
    if (!id) continue;
    seenIds.add(id);

    const prevEntry = inventoryStore.get(id);
    const newImages: string[] = Array.isArray(cart.imageUrls) ? cart.imageUrls : [];
    const now = Date.now();

    if (!prevEntry) {
      // New cart
      inventoryStore.set(id, {
        _id: id,
        vinNo: cart.vinNo,
        serialNo: cart.serialNo,
        imageUrls: newImages,
        data: cart,
        lastSeen: now,
        lastChanged: now,
      });
      added++;
    } else {
      // Detect changes: compare vinNo, serialNo, images, and key fields
      const imagesChanged =
        JSON.stringify(newImages.slice().sort()) !==
        JSON.stringify(prevEntry.imageUrls.slice().sort());

      const identityChanged =
        cart.vinNo !== prevEntry.vinNo || cart.serialNo !== prevEntry.serialNo;

      const priceChanged =
        cart.msrp !== prevEntry.data?.msrp ||
        cart.salePrice !== prevEntry.data?.salePrice;

      if (imagesChanged || identityChanged || priceChanged) {
        if (imagesChanged) {
          console.log(
            `[inventory] Images updated for cart ${id}: ${prevEntry.imageUrls.length} → ${newImages.length} images`
          );
        }
        inventoryStore.set(id, {
          _id: id,
          vinNo: cart.vinNo,
          serialNo: cart.serialNo,
          imageUrls: newImages,
          data: cart,
          lastSeen: now,
          lastChanged: now,
        });
        // Invalidate individual cart cache so detail page gets fresh data
        cache.delete(`cart:${id}`);
        updated++;
      } else {
        // No changes — just touch lastSeen
        prevEntry.lastSeen = now;
        prevEntry.data = cart; // always keep latest full payload
      }
    }
  }

  // Detect removed carts
  let removed = 0;
  for (const [id] of Array.from(inventoryStore)) {
    if (!seenIds.has(id)) {
      inventoryStore.delete(id);
      cache.delete(`cart:${id}`);
      removed++;
    }
  }

  // Clear bulk/brands/slug caches so next request rebuilds from fresh DMS data
  clearAllInventoryCaches();
  lastInventoryRefresh = Date.now();

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(
    `[inventory] Refresh complete in ${elapsed}s — added: ${added}, updated: ${updated}, removed: ${removed}, total: ${allCarts.length}`
  );

  return { added, updated, removed, total: allCarts.length };
}

function scheduleNextRefresh() {
  const ms = getMsUntilRefresh();
  const nextTime = new Date(Date.now() + ms);
  console.log(`[inventory] Next scheduled refresh at ${nextTime.toISOString()} (in ${Math.round(ms / 60000)} min)`);
  setTimeout(async () => {
    try {
      await refreshInventory();
    } catch (err: any) {
      console.error("[inventory] Scheduled refresh failed:", err.message);
    }
    scheduleNextRefresh();
  }, ms);
}

// ─────────────────────────────────────────────────────────────────────────────

export function getCartMetaBySlug(slug: string): { make: string; model: string; year: string; condition: string; color?: string } | null {
  const cachedSlugMap = getCached("slugMap");
  if (!cachedSlugMap) return null;
  const cartId = cachedSlugMap.slugToId[slug];
  if (!cartId) return null;
  const stored = inventoryStore.get(cartId);
  if (!stored) return null;
  const d = stored.data;
  const make = d?.cartType?.make || "";
  const model = d?.cartType?.model || "";
  const year = d?.cartType?.year ? String(d.cartType.year) : "";
  const color = d?.cartAttributes?.cartColor || undefined;
  const currentYear = new Date().getFullYear();
  const cartYear = d?.cartType?.year ? Number(d.cartType.year) : currentYear;
  const condition = d?.isUsed || cartYear < currentYear ? "Used" : "New";
  return { make, model, year, condition, color };
}

export interface InventorySSRItem {
  id: string;
  slug: string;
  make: string;
  model: string;
  year: string;
  condition: "New" | "Used";
  price?: number;
  salePrice?: number;
  color?: string;
  imageUrl?: string;
  powerType?: string;
}

export function getInventoryForSSR(): InventorySSRItem[] {
  const slugMap = getCached("slugMap") as { idToSlug: Record<string, string> } | null;
  const currentYear = new Date().getFullYear();
  const items: InventorySSRItem[] = [];

  for (const [id, stored] of inventoryStore) {
    const slug = slugMap?.idToSlug?.[id];
    if (!slug) continue;
    const d = stored.data;
    const make: string = d?.cartType?.make || "";
    const model: string = d?.cartType?.model || "";
    const year: string = d?.cartType?.year ? String(d.cartType.year) : "";
    const cartYear = d?.cartType?.year ? Number(d.cartType.year) : currentYear;
    const condition: "New" | "Used" = (d?.isUsed || cartYear < currentYear) ? "Used" : "New";
    const color: string | undefined = d?.cartAttributes?.cartColor || undefined;
    const price: number | undefined = d?.msrp || undefined;
    const salePrice: number | undefined = d?.salePrice || undefined;
    const imageUrl: string | undefined = stored.imageUrls?.[0] ? `${S3_BASE}${stored.imageUrls[0]}` : undefined;
    const powerType: string | undefined = d?.cartAttributes?.powerType || d?.cartType?.powerType || undefined;
    items.push({ id, slug, make, model, year, condition, color, price, salePrice, imageUrl, powerType });
  }

  // Sort: images first, then new before used
  return items.sort((a, b) => {
    const aScore = (a.imageUrl ? 2 : 0) + (a.condition === "New" ? 1 : 0);
    const bScore = (b.imageUrl ? 2 : 0) + (b.condition === "New" ? 1 : 0);
    return bScore - aScore;
  });
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Seed inventoryStore immediately on startup so image merges work from first request
  refreshInventory().catch((err) =>
    console.error("[inventory] Startup refresh failed:", err.message)
  );

  // Kick off the nightly refresh scheduler
  scheduleNextRefresh();

  app.get("/api/stores", async (_req, res) => {
    try {
      const cached = getCached("stores");
      if (cached) {
        return res.json(cached);
      }
      const data = await fetchDMS("/tigon-stores");
      setCache("stores", data);
      res.json(data);
    } catch (error: any) {
      console.error("Error fetching stores:", error.message);
      res.status(500).json({ error: "Failed to fetch stores" });
    }
  });

  app.get("/api/carts", async (req, res) => {
    try {
      const pageNumber = parseInt(req.query.pageNumber as string) || 0;
      const pageSize = parseInt(req.query.pageSize as string) || 20;

      const filterBody: any = {};
      if (req.query.searchText) filterBody.searchText = req.query.searchText;
      if (req.query.priceSortASC !== undefined) filterBody.priceSortASC = req.query.priceSortASC === "true";
      if (req.query.isNew === "true") filterBody.isNew = true;
      if (req.query.isUsed === "true") filterBody.isUsed = true;
      if (req.query.isElectric === "true") filterBody.isElectric = true;
      if (req.query.isGas === "true") filterBody.isGas = true;
      if (req.query.isStreetLegal === "true") filterBody.isStreetLegal = true;
      if (req.query.isLifted === "true") filterBody.isLifted = true;
      if (req.query.makes) filterBody.makes = (req.query.makes as string).split(",").map((m) => m.toLowerCase().replace(/[^a-z0-9]/g, "_"));
      if (req.query.models) filterBody.models = (req.query.models as string).split(",").map((m) => m.toLowerCase());
      if (req.query.colors) filterBody.colors = (req.query.colors as string).split(",").map((c) => c.toLowerCase());
      if (req.query.seats) filterBody.seats = (req.query.seats as string).split(",").map((s) => s.toLowerCase());
      if (req.query.driveTrain) filterBody.driveTrain = (req.query.driveTrain as string).split(",").map((d) => d.toLowerCase());
      if (req.query.storeIds) filterBody.storeIds = (req.query.storeIds as string).split(",");

      const bulkKey = `cartsBulk:${JSON.stringify(filterBody)}`;
      let allSorted: any[] | null = getCached(bulkKey);

      if (!allSorted) {
        const bulkBody = { ...filterBody, pageNumber: 0, pageSize: 500 };
        const bulkData = await fetchDMS("/get-carts", bulkBody);
        const allCarts: any[] = bulkData?.carts || [];

        // Merge with inventoryStore to ensure latest images are applied
        const enriched = allCarts.map((cart) => {
          const stored = inventoryStore.get(cart._id);
          if (stored && stored.imageUrls.length > 0 && (cart.imageUrls || []).length === 0) {
            return { ...cart, imageUrls: stored.imageUrls };
          }
          return cart;
        });

        const hasPriceSort = filterBody.priceSortASC !== undefined;
        allSorted = hasPriceSort ? enriched : sortCartsImageFirst(enriched);
        setCache(bulkKey, allSorted);

        // Background: fetch individual cart details for carts missing images
        // so inventoryStore is populated for future requests
        const missingImageIds = enriched
          .filter((c) => !c.imageUrls || c.imageUrls.length === 0)
          .map((c) => c._id as string)
          .filter(Boolean)
          .slice(0, 20); // cap at 20 per bulk request to avoid flooding

        if (missingImageIds.length > 0) {
          setImmediate(async () => {
            for (const cartId of missingImageIds) {
              try {
                const detail = await fetchDMS("/get-cart-by-id", { cartId });
                const imgs: string[] = detail?.imageUrls || [];
                if (imgs.length > 0) {
                  const entry = inventoryStore.get(cartId);
                  if (entry) {
                    entry.imageUrls = imgs;
                  } else {
                    inventoryStore.set(cartId, {
                      _id: cartId,
                      vinNo: detail?.vinNo,
                      serialNo: detail?.serialNo,
                      imageUrls: imgs,
                      data: detail,
                      lastSeen: Date.now(),
                      lastChanged: Date.now(),
                    });
                  }
                  // Bust caches so next request sees fresh images
                  clearAllInventoryCaches();
                }
              } catch {
                // silently ignore individual failures
              }
            }
          });
        }
      } // end if (!allSorted)

      const start = pageNumber * pageSize;
      const sliced = allSorted.slice(start, start + pageSize);

      res.json({ carts: sliced, totalCarts: allSorted.length });
    } catch (error: any) {
      console.error("Error fetching carts:", error.message);
      res.status(500).json({ error: "Failed to fetch carts" });
    }
  });

  app.get("/api/cart/:id", async (req, res) => {
    try {
      const cartId = req.params.id;
      const cacheKey = `cart:${cartId}`;
      const cached = getCached(cacheKey);
      if (cached) {
        return res.json(cached);
      }

      const data = await fetchDMS("/get-cart-by-id", { cartId });

      // Merge stored images if DMS returned none (image propagation safety)
      if (data && inventoryStore.has(cartId)) {
        const stored = inventoryStore.get(cartId)!;
        const liveImages: string[] = data.imageUrls || [];
        if (liveImages.length === 0 && stored.imageUrls.length > 0) {
          data.imageUrls = stored.imageUrls;
        } else if (liveImages.length > 0) {
          // Update store with latest images from the direct cart fetch
          stored.imageUrls = liveImages;
        }
      }

      setCache(cacheKey, data);
      res.json(data);
    } catch (error: any) {
      console.error("Error fetching cart:", error.message);
      res.status(500).json({ error: "Failed to fetch cart" });
    }
  });

  app.post("/api/cart-models", async (req, res) => {
    try {
      const { makeKeys } = req.body;
      if (!makeKeys || !Array.isArray(makeKeys)) {
        return res.status(400).json({ error: "makeKeys array required" });
      }

      const cacheKey = `models:${makeKeys.sort().join(",")}`;
      const cached = getCached(cacheKey);
      if (cached) {
        return res.json(cached);
      }

      const data = await fetchDMS("/get-cart-models", { makeKeys });
      setCache(cacheKey, data);
      res.json(data);
    } catch (error: any) {
      console.error("Error fetching cart models:", error.message);
      res.status(500).json({ error: "Failed to fetch cart models" });
    }
  });

  app.post("/api/cart-colors", async (req, res) => {
    try {
      const { makeKeys } = req.body;
      if (!makeKeys || !Array.isArray(makeKeys)) {
        return res.status(400).json({ error: "makeKeys array required" });
      }

      const cacheKey = `colors:${makeKeys.sort().join(",")}`;
      const cached = getCached(cacheKey);
      if (cached) {
        return res.json(cached);
      }

      const data = await fetchDMS("/get-cart-colors", { makeKeys });
      setCache(cacheKey, data);
      res.json(data);
    } catch (error: any) {
      console.error("Error fetching cart colors:", error.message);
      res.status(500).json({ error: "Failed to fetch cart models" });
    }
  });

  app.get("/api/brands", async (_req, res) => {
    try {
      const cached = getCached("brands");
      if (cached) {
        return res.json(cached);
      }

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
      res.json(brands);
    } catch (error: any) {
      console.error("Error fetching brands:", error.message);
      res.status(500).json({ error: "Failed to fetch brands" });
    }
  });

  app.get("/api/slug-map", async (_req, res) => {
    try {
      const result = await getSlugMap();
      res.json(result);
    } catch (error: any) {
      console.error("Error building slug map:", error.message);
      res.status(500).json({ error: "Failed to build slug map" });
    }
  });

  // Admin endpoint: view inventory sync status
  app.get("/api/admin/inventory-status", async (_req, res) => {
    const now = Date.now();
    const nextRefresh = getNextRefreshTime();
    const stored = Array.from(inventoryStore.values());
    const withImages = stored.filter((c) => c.imageUrls.length > 0).length;
    res.json({
      totalTracked: inventoryStore.size,
      withImages,
      withoutImages: inventoryStore.size - withImages,
      lastRefreshedAt: lastInventoryRefresh
        ? new Date(lastInventoryRefresh).toISOString()
        : null,
      nextRefreshAt: new Date(nextRefresh).toISOString(),
      msUntilNextRefresh: nextRefresh - now,
    });
  });

  // Admin endpoint: trigger an immediate manual refresh
  app.post("/api/admin/refresh-inventory", async (_req, res) => {
    try {
      const result = await refreshInventory();
      res.json({ success: true, ...result });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  async function getSlugMap(): Promise<{ slugToId: Record<string, string>; idToSlug: Record<string, string> }> {
    const cached = getCached("slugMap");
    if (cached) return cached;

    const [cartsData, storesData] = await Promise.all([
      fetchDMS("/get-carts", { pageNumber: 0, pageSize: 500 }),
      fetchDMS("/tigon-stores"),
    ]);

    const carts = cartsData?.carts || [];
    const stores: any[] = storesData || [];
    const storeMap = new Map<string, any>();
    for (const store of stores) {
      if (store.storeId) storeMap.set(store.storeId, store);
    }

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
      const make = cart?.cartType?.make || "";
      const model = cart?.cartType?.model || "";
      const color = cart?.cartAttributes?.cartColor || "";
      const storeId = cart?.cartLocation?.locationId || cart?.cartLocation?.latestStoreId || "";
      const store = storeMap.get(storeId);
      const city = store?.address?.city || "";
      const state = store?.address?.state || "";
      const country = store?.address?.country || "USA";

      const parts = [make, model, color, city, state, country]
        .map(toSlugPart)
        .filter(Boolean);

      const baseSlug = parts.length > 0 ? parts.join("-") : `cart-${cart._id}`;

      let finalSlug: string;
      if (slugCounts[baseSlug] === undefined) {
        slugCounts[baseSlug] = 0;
        finalSlug = baseSlug;
      } else {
        slugCounts[baseSlug]++;
        const modifier = String(slugCounts[baseSlug]).padStart(2, "0");
        finalSlug = `${baseSlug}-${modifier}`;
      }

      slugToId[finalSlug] = cart._id;
      idToSlug[cart._id] = finalSlug;
    }

    const result = { slugToId, idToSlug };
    setCache("slugMap", result);
    return result;
  }

  // ── SITEMAP HELPERS ──────────────────────────────────────────────────────
  const xmlSend = (res: any, xml: string) => {
    res.set("Content-Type", "application/xml; charset=utf-8");
    res.send(xml);
  };
  const xmlHeader = `<?xml version="1.0" encoding="UTF-8"?>`;
  const urlsetNS = `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;
  const urlsetClose = `</urlset>`;
  const makeUrl = (loc: string, mod: string, freq: string, pri: string) =>
    `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${mod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${pri}</priority>\n  </url>`;

  // ── SITEMAP INDEX ────────────────────────────────────────────────────────
  app.get("/sitemap.xml", (req, res) => {
    const cached = getCached("sitemapIndex");
    if (cached) return xmlSend(res, cached);

    const baseUrl = req.protocol + "://" + req.get("host");
    const today = new Date().toISOString().split("T")[0];

    const namedSitemaps = [
      "/pages-sitemap.xml",
      "/brand-sitemap.xml",
      "/models-sitemap.xml",
      "/inventory-sitemap.xml",
      "/images-sitemap.xml",
      "/states-sitemap.xml",
      "/organization-sitemap.xml",
      "/categories-sitemap.xml",
      "/tags-sitemap.xml",
      "/author-sitemap.xml",
    ];

    const stateSitemaps: string[] = [];
    const stateInfo = getAllStateSitemapInfo();
    for (const { stateSlug, batches } of stateInfo) {
      for (let i = 0; i < batches.length; i++) {
        stateSitemaps.push(`/${stateSlug}-sitemap${i + 1}.xml`);
      }
    }

    const xml = buildSitemapIndexXml(baseUrl, [...namedSitemaps, ...stateSitemaps], today);
    setCache("sitemapIndex", xml);
    xmlSend(res, xml);
  });

  // ── PAGES SITEMAP (core static pages + policies) ──────────────────────────
  app.get("/pages-sitemap.xml", (req, res) => {
    const cached = getCached("sitemapPages");
    if (cached) return xmlSend(res, cached);

    const baseUrl = req.protocol + "://" + req.get("host");
    const today = new Date().toISOString().split("T")[0];

    const pages: { path: string; freq: string; pri: string }[] = [
      { path: "/", freq: "daily", pri: "1.0" },
      { path: "/inventory", freq: "daily", pri: "0.9" },
      { path: "/new-carts", freq: "daily", pri: "0.9" },
      { path: "/used-carts", freq: "daily", pri: "0.9" },
      { path: "/financing", freq: "monthly", pri: "0.8" },
      { path: "/location", freq: "monthly", pri: "0.8" },
      { path: "/policy/terms-and-conditions", freq: "yearly", pri: "0.4" },
      { path: "/policy/return-policy", freq: "yearly", pri: "0.4" },
      { path: "/policy/privacy-policy", freq: "yearly", pri: "0.4" },
      { path: "/policy/delivery-policy", freq: "yearly", pri: "0.4" },
      { path: "/policy/rental-policy", freq: "yearly", pri: "0.4" },
      { path: "/policy/storage-policy", freq: "yearly", pri: "0.4" },
      { path: "/policy/publishing-policy", freq: "yearly", pri: "0.4" },
      { path: "/policy/feedback-policy", freq: "yearly", pri: "0.4" },
      { path: "/policy/corrections-policy", freq: "yearly", pri: "0.4" },
      { path: "/policy/diversity-policy", freq: "yearly", pri: "0.4" },
      { path: "/policy/ethics-policy", freq: "yearly", pri: "0.4" },
      { path: "/policy/staffing-report", freq: "yearly", pri: "0.4" },
    ];

    let xml = `${xmlHeader}\n${urlsetNS}\n`;
    for (const { path, freq, pri } of pages) {
      xml += makeUrl(`${baseUrl}${path}`, today, freq, pri) + "\n";
    }
    xml += urlsetClose;

    setCache("sitemapPages", xml);
    xmlSend(res, xml);
  });

  // Backward-compat redirect for old core-sitemap.xml URL
  app.get("/core-sitemap.xml", (_req, res) => res.redirect(301, "/pages-sitemap.xml"));

  // Redirect old apply-for-financing URL to the financing page
  app.get(["/apply-for-financing", "/apply-for-financing/"], (_req, res) => res.redirect(301, "/financing"));

  // ── BRAND SITEMAP (all brand landing pages) ───────────────────────────────
  app.get("/brand-sitemap.xml", (req, res) => {
    const cached = getCached("sitemapBrand");
    if (cached) return xmlSend(res, cached);

    const baseUrl = req.protocol + "://" + req.get("host");
    const today = new Date().toISOString().split("T")[0];

    const brandPaths = [
      "/denago", "/evolution", "/swift-ev", "/teko-ev", "/tara-ev",
      "/icon", "/epic", "/atlas", "/club-car", "/royal", "/cushman",
      "/coleman", "/columbia", "/star", "/ezgo", "/tomberline",
      "/yamaha", "/bintelli", "/cricket",
    ];

    let xml = `${xmlHeader}\n${urlsetNS}\n`;
    for (const path of brandPaths) {
      xml += makeUrl(`${baseUrl}${path}`, today, "weekly", "0.8") + "\n";
    }
    xml += urlsetClose;

    setCache("sitemapBrand", xml);
    xmlSend(res, xml);
  });

  // ── MODELS SITEMAP (brand model detail pages) ─────────────────────────────
  app.get("/models-sitemap.xml", (req, res) => {
    const cached = getCached("sitemapModels");
    if (cached) return xmlSend(res, cached);

    const baseUrl = req.protocol + "://" + req.get("host");
    const today = new Date().toISOString().split("T")[0];

    const modelPages = [
      // DENAGO
      "/denago/ev-city", "/denago/ev-nomad", "/denago/ev-nomad-xl",
      "/denago/ev-rover-xl", "/denago/ev-rover-xl6", "/denago/ev-rover-xxl",
      // EVOLUTION
      "/evolution/classic-2-plus", "/evolution/classic-2-pro",
      "/evolution/classic-4-plus", "/evolution/classic-4-pro",
      "/evolution/d3", "/evolution/d3-lifted",
      "/evolution/d5-maverick-22", "/evolution/d5-maverick-22-plus",
      "/evolution/d5-maverick-4", "/evolution/d5-maverick-4-plus",
      "/evolution/d5-maverick-42-plus", "/evolution/d5-maverick-6",
      "/evolution/d5-maverick-6-plus", "/evolution/d5-ranger-22",
      "/evolution/d5-ranger-22-plus", "/evolution/d5-ranger-4",
      "/evolution/d5-ranger-4-plus", "/evolution/d5-ranger-42-plus",
      "/evolution/d5-ranger-6", "/evolution/d5-ranger-6-plus",
      "/evolution/carrier-6-plus", "/evolution/carrier-8-plus",
      "/evolution/d6-max-gt4", "/evolution/d6-max-gt6",
      "/evolution/d6-max-xt4", "/evolution/d6-max-xt6",
      "/evolution/forester-4-plus", "/evolution/forester-6-plus",
      "/evolution/turfman-200", "/evolution/turfman-800", "/evolution/turfman-1000",
      // SWIFT EV
      "/swift-ev/mach-4", "/swift-ev/mach-4e",
      "/swift-ev/mach-6", "/swift-ev/mach-6e",
      // TEKO EV
      "/teko-ev/turbolite", "/teko-ev/turbo", "/teko-ev/trophy",
      "/teko-ev/trophy-plus", "/teko-ev/triumph",
      // TARA EV
      "/tara-ev/spirit-air", "/tara-ev/spirit-plus", "/tara-ev/roadster-2",
      "/tara-ev/roadster-2-plus-2", "/tara-ev/explorer-2-plus-2",
    ];

    let xml = `${xmlHeader}\n${urlsetNS}\n`;
    for (const path of modelPages) {
      xml += makeUrl(`${baseUrl}${path}`, today, "weekly", "0.7") + "\n";
    }
    xml += urlsetClose;

    setCache("sitemapModels", xml);
    xmlSend(res, xml);
  });

  // ── INVENTORY SITEMAP (cart detail pages + images) ────────────────────────
  app.get("/inventory-sitemap.xml", async (req, res) => {
    try {
      const cached = getCached("sitemapInventory");
      if (cached) return xmlSend(res, cached);

      const slugMap = await getSlugMap();
      const baseUrl = req.protocol + "://" + req.get("host");
      const today = new Date().toISOString().split("T")[0];

      const cartsData = await (async () => {
        const c = getCached("sitemapCarts");
        if (c) return c;
        const d = await fetchDMS("/get-carts", { pageNumber: 0, pageSize: 500 });
        setCache("sitemapCarts", d);
        return d;
      })();
      const carts: any[] = cartsData?.carts || [];
      const cartById = new Map<string, any>();
      for (const cart of carts) cartById.set(cart._id, cart);

      const escapeXml = (s: string) =>
        s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

      let xml = `${xmlHeader}\n`;
      xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
      xml += `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

      for (const [slug, cartId] of Object.entries(slugMap.slugToId)) {
        const cart = cartById.get(cartId as string);
        const make = cart?.cartType?.make || "";
        const model = cart?.cartType?.model || "";
        const color = cart?.cartAttributes?.cartColor || "";
        const title = [make, model, color].filter(Boolean).join(" ") || "Golf Cart";

        const storedEntry = inventoryStore.get(cartId as string);
        const images: string[] =
          storedEntry && storedEntry.imageUrls.length > 0
            ? storedEntry.imageUrls
            : cart?.imageUrls || [];

        xml += `  <url>\n`;
        xml += `    <loc>${baseUrl}/golfcart/${slug}</loc>\n`;
        xml += `    <lastmod>${today}</lastmod>\n`;
        xml += `    <changefreq>weekly</changefreq>\n`;
        xml += `    <priority>0.9</priority>\n`;
        for (const img of images) {
          xml += `    <image:image>\n`;
          xml += `      <image:loc>${escapeXml(S3_BASE + img)}</image:loc>\n`;
          xml += `      <image:title>${escapeXml(title)}</image:title>\n`;
          xml += `      <image:caption>${escapeXml(`${title} - TIGON USA Golf Cart`)}</image:caption>\n`;
          xml += `    </image:image>\n`;
        }
        xml += `  </url>\n`;
      }

      xml += urlsetClose;
      setCache("sitemapInventory", xml);
      xmlSend(res, xml);
    } catch (error: any) {
      console.error("Error generating inventory sitemap:", error.message);
      res.status(500).send("Failed to generate sitemap");
    }
  });

  // ── IMAGES SITEMAP (image attachment sitemap — all cart photos) ───────────
  app.get("/images-sitemap.xml", async (req, res) => {
    try {
      const cached = getCached("sitemapImages");
      if (cached) return xmlSend(res, cached);

      const slugMap = await getSlugMap();
      const baseUrl = req.protocol + "://" + req.get("host");
      const today = new Date().toISOString().split("T")[0];

      const cartsData = await (async () => {
        const c = getCached("sitemapCarts");
        if (c) return c;
        const d = await fetchDMS("/get-carts", { pageNumber: 0, pageSize: 500 });
        setCache("sitemapCarts", d);
        return d;
      })();
      const carts: any[] = cartsData?.carts || [];
      const cartById = new Map<string, any>();
      for (const cart of carts) cartById.set(cart._id, cart);

      const escapeXml = (s: string) =>
        s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

      let xml = `${xmlHeader}\n`;
      xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
      xml += `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

      for (const [slug, cartId] of Object.entries(slugMap.slugToId)) {
        const cart = cartById.get(cartId as string);
        const make = cart?.cartType?.make || "";
        const model = cart?.cartType?.model || "";
        const color = cart?.cartAttributes?.cartColor || "";
        const title = [make, model, color].filter(Boolean).join(" ") || "Golf Cart";

        const storedEntry = inventoryStore.get(cartId as string);
        const images: string[] =
          storedEntry && storedEntry.imageUrls.length > 0
            ? storedEntry.imageUrls
            : cart?.imageUrls || [];

        if (images.length === 0) continue;

        xml += `  <url>\n`;
        xml += `    <loc>${baseUrl}/golfcart/${slug}</loc>\n`;
        xml += `    <lastmod>${today}</lastmod>\n`;
        for (const img of images) {
          xml += `    <image:image>\n`;
          xml += `      <image:loc>${escapeXml(S3_BASE + img)}</image:loc>\n`;
          xml += `      <image:title>${escapeXml(title)}</image:title>\n`;
          xml += `      <image:caption>${escapeXml(`${title} - TIGON USA Golf Cart Dealership`)}</image:caption>\n`;
          xml += `    </image:image>\n`;
        }
        xml += `  </url>\n`;
      }

      xml += urlsetClose;
      setCache("sitemapImages", xml);
      xmlSend(res, xml);
    } catch (error: any) {
      console.error("Error generating images sitemap:", error.message);
      res.status(500).send("Failed to generate sitemap");
    }
  });

  // ── STATES SITEMAP (all 52 state landing pages) ───────────────────────────
  app.get("/states-sitemap.xml", (req, res) => {
    const cached = getCached("sitemapStates");
    if (cached) return xmlSend(res, cached);

    const baseUrl = req.protocol + "://" + req.get("host");
    const today = new Date().toISOString().split("T")[0];

    const stateSlugs = [
      "alabama", "alaska", "arizona", "arkansas", "california", "colorado",
      "connecticut", "delaware", "florida", "georgia", "hawaii", "idaho",
      "illinois", "indiana", "iowa", "kansas", "kentucky", "louisiana",
      "maine", "maryland", "massachusetts", "michigan", "minnesota",
      "mississippi", "missouri", "montana", "nebraska", "nevada",
      "new-hampshire", "new-jersey", "new-mexico", "new-york",
      "north-carolina", "north-dakota", "ohio", "oklahoma", "oregon",
      "pennsylvania", "rhode-island", "south-carolina", "south-dakota",
      "tennessee", "texas", "utah", "vermont", "virginia", "washington",
      "west-virginia", "wisconsin", "wyoming",
      "district-of-columbia", "puerto-rico",
    ];

    let xml = `${xmlHeader}\n${urlsetNS}\n`;
    for (const slug of stateSlugs) {
      xml += makeUrl(`${baseUrl}/${slug}`, today, "monthly", "0.6") + "\n";
    }
    xml += urlsetClose;

    setCache("sitemapStates", xml);
    xmlSend(res, xml);
  });

  // ── ORGANIZATION SITEMAP (dealership location pages) ──────────────────────
  app.get("/organization-sitemap.xml", (req, res) => {
    const cached = getCached("sitemapOrganization");
    if (cached) return xmlSend(res, cached);

    const baseUrl = req.protocol + "://" + req.get("host");
    const today = new Date().toISOString().split("T")[0];

    const dealershipSlugs = [
      "hatfield", "ocean-view", "long-pond", "pocono", "dover",
      "scranton-wilkes-barre", "raleigh", "south-bend", "gloucester-point",
      "bayville", "waretown", "orangeburg", "swanton", "lecanto", "rio-grande",
    ];

    let xml = `${xmlHeader}\n${urlsetNS}\n`;
    xml += makeUrl(`${baseUrl}/location`, today, "monthly", "0.8") + "\n";
    for (const slug of dealershipSlugs) {
      xml += makeUrl(`${baseUrl}/${slug}`, today, "monthly", "0.7") + "\n";
    }
    xml += urlsetClose;

    setCache("sitemapOrganization", xml);
    xmlSend(res, xml);
  });

  // ── CATEGORIES SITEMAP (catalog category taxonomy pages) ──────────────────
  app.get("/categories-sitemap.xml", async (req, res) => {
    try {
      const cached = getCached("sitemapCategories");
      if (cached) return xmlSend(res, cached);

      const baseUrl = req.protocol + "://" + req.get("host");
      const today = new Date().toISOString().split("T")[0];

      let categoryTerms: any[] = [];
      try {
        const taxonomy = await catalogStorage.getTaxonomyBySlug("category");
        if (taxonomy) {
          categoryTerms = await catalogStorage.getTermsWithCounts(taxonomy.id);
        }
      } catch { /* no category taxonomy yet */ }

      let xml = `${xmlHeader}\n${urlsetNS}\n`;
      xml += makeUrl(`${baseUrl}/new-carts`, today, "daily", "0.9") + "\n";
      xml += makeUrl(`${baseUrl}/used-carts`, today, "daily", "0.9") + "\n";
      for (const term of categoryTerms) {
        if (term.slug) {
          xml += makeUrl(`${baseUrl}/category/${term.slug}`, today, "weekly", "0.6") + "\n";
        }
      }
      xml += urlsetClose;

      setCache("sitemapCategories", xml);
      xmlSend(res, xml);
    } catch (error: any) {
      console.error("Error generating categories sitemap:", error.message);
      res.status(500).send("Failed to generate sitemap");
    }
  });

  // ── TAGS SITEMAP (catalog tag taxonomy pages) ─────────────────────────────
  app.get("/tags-sitemap.xml", async (req, res) => {
    try {
      const cached = getCached("sitemapTags");
      if (cached) return xmlSend(res, cached);

      const baseUrl = req.protocol + "://" + req.get("host");
      const today = new Date().toISOString().split("T")[0];

      let tagTerms: any[] = [];
      try {
        const taxonomy = await catalogStorage.getTaxonomyBySlug("post_tag");
        if (taxonomy) {
          tagTerms = await catalogStorage.getTermsWithCounts(taxonomy.id);
        }
      } catch { /* no tag taxonomy yet */ }

      let xml = `${xmlHeader}\n${urlsetNS}\n`;
      for (const term of tagTerms) {
        if (term.slug) {
          xml += makeUrl(`${baseUrl}/tag/${term.slug}`, today, "weekly", "0.5") + "\n";
        }
      }
      if (tagTerms.length === 0) {
        xml += makeUrl(`${baseUrl}/inventory`, today, "daily", "0.9") + "\n";
      }
      xml += urlsetClose;

      setCache("sitemapTags", xml);
      xmlSend(res, xml);
    } catch (error: any) {
      console.error("Error generating tags sitemap:", error.message);
      res.status(500).send("Failed to generate sitemap");
    }
  });

  // ── AUTHOR SITEMAP (company/brand author page) ────────────────────────────
  app.get("/author-sitemap.xml", (req, res) => {
    const cached = getCached("sitemapAuthor");
    if (cached) return xmlSend(res, cached);

    const baseUrl = req.protocol + "://" + req.get("host");
    const today = new Date().toISOString().split("T")[0];

    let xml = `${xmlHeader}\n${urlsetNS}\n`;
    xml += makeUrl(`${baseUrl}/`, today, "daily", "1.0") + "\n";
    xml += urlsetClose;

    setCache("sitemapAuthor", xml);
    xmlSend(res, xml);
  });

  // ── PER-STATE LOCATION SITEMAPS ──────────────────────────────────────────
  // Matches /{state-slug}-sitemap{n}.xml  e.g. /texas-sitemap1.xml
  app.get(/^\/([a-z-]+)-sitemap(\d+)\.xml$/, (req, res) => {
    const match = req.path.match(/^\/([a-z-]+)-sitemap(\d+)\.xml$/);
    if (!match) return res.status(404).send("Not found");

    const stateSlug = match[1];
    const batchIndex = parseInt(match[2], 10) - 1;

    const cacheKey = `sitemap:${stateSlug}:${batchIndex}`;
    const cached = getCached(cacheKey);
    if (cached) {
      res.set("Content-Type", "application/xml; charset=utf-8");
      return res.send(cached);
    }

    const urls = getStateSitemapBatch(stateSlug, batchIndex);
    if (!urls) return res.status(404).send("Sitemap not found");

    const baseUrl = req.protocol + "://" + req.get("host");
    const today = new Date().toISOString().split("T")[0];

    const xml = buildUrlsetXml(baseUrl, urls, today, "0.7", "monthly");
    setCache(cacheKey, xml);
    res.set("Content-Type", "application/xml; charset=utf-8");
    res.send(xml);
  });

  app.post("/api/featured-carts", async (req, res) => {
    try {
      const key = req.body.key || "national";
      const cacheKey = `featured:${key}`;
      const cached = getCached(cacheKey);
      if (cached) {
        return res.json(cached);
      }

      const data = await fetchDMS("/get-featured-carts", { key });
      setCache(cacheKey, data);
      res.json(data);
    } catch (error: any) {
      console.error("Error fetching featured carts:", error.message);
      res.status(500).json({ error: "Failed to fetch featured carts" });
    }
  });

  // ── SITEMAP PAGE DATA ─────────────────────────────────────────────────────
  app.get("/api/sitemap-page", async (req, res) => {
    try {
      const cached = getCached("sitemapPageData");
      if (cached) return res.json(cached);

      const [cartsData, storesData] = await Promise.all([
        fetchDMS("/get-carts", { pageNumber: 0, pageSize: 500 }),
        fetchDMS("/tigon-stores"),
      ]);

      const carts: any[] = cartsData?.carts || [];
      const stores: any[] = storesData || [];
      const storeMap = new Map<string, any>();
      for (const store of stores) {
        if (store.storeId) storeMap.set(store.storeId, store);
      }

      const slugMap = await getSlugMap();
      const currentYear = new Date().getFullYear();

      const inventory: { slug: string; name: string }[] = [];
      for (const cart of carts) {
        const id: string = cart._id;
        const slug = slugMap.idToSlug[id];
        if (!slug) continue;
        const make: string = cart?.cartType?.make || "";
        const model: string = cart?.cartType?.model || "";
        const color: string = cart?.cartAttributes?.cartColor || "";
        const year: string = cart?.cartType?.year ? String(cart.cartType.year) : "";
        const storeId = cart?.cartLocation?.locationId || cart?.cartLocation?.latestStoreId || "";
        const store = storeMap.get(storeId);
        const city: string = store?.address?.city || "";
        const state: string = store?.address?.state || "";
        const nameParts = [year, make, model, color].filter(Boolean).join(" ");
        const location = city && state ? ` in ${city}, ${state}` : city ? ` in ${city}` : "";
        inventory.push({ slug, name: nameParts + location });
      }

      let categories: { name: string; slug: string; children?: { name: string; slug: string }[] }[] = [];
      let tags: { name: string; slug: string }[] = [];
      try {
        const catTax = await catalogStorage.getTaxonomyBySlug("category");
        if (catTax) {
          const terms = await catalogStorage.getTermsWithCounts(catTax.id);
          categories = terms.map((t: any) => ({ name: t.name, slug: t.slug }));
        }
      } catch { /* no categories yet */ }
      try {
        const tagTax = await catalogStorage.getTaxonomyBySlug("post_tag");
        if (tagTax) {
          const terms = await catalogStorage.getTermsWithCounts(tagTax.id);
          tags = terms.map((t: any) => ({ name: t.name, slug: t.slug }));
        }
      } catch { /* no tags yet */ }

      const result = { inventory, categories, tags };
      setCache("sitemapPageData", result);
      res.json(result);
    } catch (error: any) {
      console.error("Error generating sitemap page data:", error.message);
      res.status(500).json({ inventory: [], categories: [], tags: [] });
    }
  });

  registerCatalogRoutes(app, inventoryStore);

  return httpServer;
}
