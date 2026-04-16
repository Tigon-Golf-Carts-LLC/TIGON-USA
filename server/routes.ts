import type { Express } from "express";
import { createServer, type Server } from "http";
import { registerCatalogRoutes } from "./catalog-routes";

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

  app.get("/sitemap.xml", async (req, res) => {
    try {
      const slugMap = await getSlugMap();
      const baseUrl = req.protocol + "://" + req.get("host");
      const today = new Date().toISOString().split("T")[0];

      const cartsData = await (async () => {
        const cached = getCached("sitemapCarts");
        if (cached) return cached;
        const data = await fetchDMS("/get-carts", { pageNumber: 0, pageSize: 500 });
        setCache("sitemapCarts", data);
        return data;
      })();
      const carts: any[] = cartsData?.carts || [];

      const cartById = new Map<string, any>();
      for (const cart of carts) {
        cartById.set(cart._id, cart);
      }

      const escapeXml = (str: string) =>
        str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

      let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
      xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
      xml += `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

      xml += `  <url>\n    <loc>${baseUrl}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n`;
      xml += `  <url>\n    <loc>${baseUrl}/inventory</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>\n`;
      xml += `  <url>\n    <loc>${baseUrl}/financing</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;

      for (const [slug, cartId] of Object.entries(slugMap.slugToId)) {
        const cart = cartById.get(cartId as string);
        const make = cart?.cartType?.make || "";
        const model = cart?.cartType?.model || "";
        const color = cart?.cartAttributes?.cartColor || "";
        const titleParts = [make, model, color].filter(Boolean);
        const title = titleParts.length > 0 ? titleParts.join(" ") : "Golf Cart";

        // Use stored images if available (they may be more up-to-date)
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
          const imageUrl = S3_BASE + img;
          xml += `    <image:image>\n`;
          xml += `      <image:loc>${escapeXml(imageUrl)}</image:loc>\n`;
          xml += `      <image:title>${escapeXml(title)}</image:title>\n`;
          xml += `      <image:caption>${escapeXml(`${title} - TIGON USA Golf Cart`)}</image:caption>\n`;
          xml += `    </image:image>\n`;
        }

        xml += `  </url>\n`;
      }

      xml += `</urlset>`;

      res.set("Content-Type", "application/xml; charset=utf-8");
      res.send(xml);
    } catch (error: any) {
      console.error("Error generating sitemap:", error.message);
      res.status(500).send("Failed to generate sitemap");
    }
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

  registerCatalogRoutes(app, inventoryStore);

  return httpServer;
}
