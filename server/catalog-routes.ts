import type { Express } from "express";
import { catalogStorage } from "./catalog-storage";
import { CreateTaxonomySchema, UpdateTaxonomySchema, CreateTermSchema, UpdateTermSchema, AssignTermSchema } from "../shared/catalog-schema";

const catalogCache = new Map<string, { data: any; expiry: number }>();
const CACHE_TTL_MS = 5 * 60 * 1000;

function getCached(key: string) {
  const e = catalogCache.get(key);
  if (e && Date.now() < e.expiry) return e.data;
  catalogCache.delete(key);
  return null;
}
function setCache(key: string, data: any) {
  catalogCache.set(key, { data, expiry: Date.now() + CACHE_TTL_MS });
}
function clearCache(prefix?: string) {
  if (!prefix) { catalogCache.clear(); return; }
  Array.from(catalogCache.keys()).forEach((k) => { if (k.startsWith(prefix)) catalogCache.delete(k); });
}

function scoreRelated(current: any, candidate: any, currentTerms: any[]): number {
  let score = 0;
  const cMake = current.cartType?.make?.toLowerCase();
  const cModel = current.cartType?.model?.toLowerCase();
  const candMake = candidate.cartType?.make?.toLowerCase();
  const candModel = candidate.cartType?.model?.toLowerCase();
  if (cMake && candMake && cMake === candMake) score += 5;
  if (cModel && candModel && cModel === candModel) score += 3;
  if (current.isElectric === candidate.isElectric) score += 1;
  if (current.cartAttributes?.passengers === candidate.cartAttributes?.passengers) score += 1;
  return score;
}

export function registerCatalogRoutes(app: Express, inventoryStore: Map<string, any>) {

  function getCartFromStore(productId: string) {
    const entry = inventoryStore.get(productId);
    return entry ? entry.data : null;
  }

  function getAllCarts() {
    return Array.from(inventoryStore.values())
      .map((e) => e.data)
      .filter(Boolean);
  }

  // ────────────────────────────────────────────────────────────────────────────
  // Public: Taxonomies list
  // ────────────────────────────────────────────────────────────────────────────
  app.get("/api/catalog/taxonomies", async (_req, res) => {
    try {
      const cached = getCached("taxonomies");
      if (cached) return res.json(cached);
      const taxonomies = await catalogStorage.listTaxonomies();
      setCache("taxonomies", taxonomies);
      res.json(taxonomies);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // ────────────────────────────────────────────────────────────────────────────
  // Public: Terms for a taxonomy
  // ────────────────────────────────────────────────────────────────────────────
  app.get("/api/catalog/taxonomies/:taxonomySlug/terms", async (req, res) => {
    try {
      const { taxonomySlug } = req.params;
      const cacheKey = `terms:${taxonomySlug}`;
      const cached = getCached(cacheKey);
      if (cached) return res.json(cached);
      const taxonomy = await catalogStorage.getTaxonomyBySlug(taxonomySlug);
      if (!taxonomy) return res.status(404).json({ error: "Taxonomy not found" });
      const terms = await catalogStorage.getTermsWithCounts(taxonomy.id);
      const result = { taxonomy, terms };
      setCache(cacheKey, result);
      res.json(result);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // ────────────────────────────────────────────────────────────────────────────
  // Public: Term archive — /api/catalog/:taxonomySlug/:termSlug
  // Also handles alias: /api/catalog/category/:termSlug, /api/catalog/tag/:termSlug
  // ────────────────────────────────────────────────────────────────────────────
  async function handleTermArchive(taxonomySlug: string, termSlug: string, req: any, res: any) {
    try {
      const page = Math.max(1, parseInt(String(req.query.page ?? "1")));
      const pageSize = Math.min(48, Math.max(1, parseInt(String(req.query.pageSize ?? "12"))));
      const sort = String(req.query.sort ?? "latest");

      const cacheKey = `archive:${taxonomySlug}:${termSlug}:${page}:${pageSize}:${sort}`;
      const cached = getCached(cacheKey);
      if (cached) return res.json(cached);

      const taxonomy = await catalogStorage.getTaxonomyBySlug(taxonomySlug);
      if (!taxonomy) {
        return res.status(404).json({ error: "Taxonomy not found" });
      }

      let term = await catalogStorage.getTermWithTaxonomy(taxonomySlug, termSlug);
      if (!term) {
        const redirect = await catalogStorage.findRedirect(taxonomy.id, termSlug);
        if (redirect) {
          return res.json({ redirect: `/catalog/${taxonomySlug}/${redirect.new_slug}` });
        }
        return res.status(404).json({ error: "Term not found" });
      }

      // Get all descendant term IDs (hierarchical)
      const allTermIds = new Set<number>([term.id]);
      const queue = [...(term.children ?? [])];
      while (queue.length) {
        const child = queue.shift()!;
        allTermIds.add(child.id);
      }

      // Gather product IDs for all term IDs
      const productIdSets = await Promise.all(
        Array.from(allTermIds).map((tid) => catalogStorage.getProductIdsForTerm(tid))
      );
      const productIds = Array.from(new Set(productIdSets.flat()));

      // Fetch carts from in-memory store
      let carts = productIds.map((id) => getCartFromStore(id)).filter(Boolean);

      // Sort
      if (sort === "price-asc") {
        carts.sort((a, b) => (a.retailPrice ?? 0) - (b.retailPrice ?? 0));
      } else if (sort === "price-desc") {
        carts.sort((a, b) => (b.retailPrice ?? 0) - (a.retailPrice ?? 0));
      } else if (sort === "name-asc") {
        carts.sort((a, b) => {
          const aName = `${a.cartType?.make} ${a.cartType?.model}`;
          const bName = `${b.cartType?.make} ${b.cartType?.model}`;
          return aName.localeCompare(bName);
        });
      } else {
        // latest: images first, new first
        carts.sort((a, b) => {
          const CY = new Date().getFullYear();
          const aYr = a.cartType?.year ? Number(a.cartType.year) : null;
          const bYr = b.cartType?.year ? Number(b.cartType.year) : null;
          const aIsNew = !(a.isUsed === true || (aYr !== null && aYr < CY));
          const bIsNew = !(b.isUsed === true || (bYr !== null && bYr < CY));
          const aScore = (Array.isArray(a.imageUrls) && a.imageUrls.length > 0 ? 2 : 0) + (aIsNew ? 1 : 0);
          const bScore = (Array.isArray(b.imageUrls) && b.imageUrls.length > 0 ? 2 : 0) + (bIsNew ? 1 : 0);
          return bScore - aScore;
        });
      }

      const total = carts.length;
      const totalPages = Math.max(1, Math.ceil(total / pageSize));
      const paginated = carts.slice((page - 1) * pageSize, page * pageSize);

      // Breadcrumbs
      const breadcrumbs: { name: string; slug: string | null }[] = [
        { name: "Home", slug: "/" },
        { name: taxonomy.name, slug: `/catalog/${taxonomySlug}` },
      ];
      if (term.parent) {
        breadcrumbs.push({ name: term.parent.name, slug: `/catalog/${taxonomySlug}/${term.parent.slug}` });
      }
      breadcrumbs.push({ name: term.name, slug: null });

      const canonical = `${req.protocol}://${req.get("host")}/catalog/${taxonomySlug}/${termSlug}`;

      const result = {
        taxonomy,
        term,
        products: paginated,
        total,
        page,
        pageSize,
        totalPages,
        breadcrumbs,
        children: term.children ?? [],
        canonical,
      };

      setCache(cacheKey, result);
      res.json(result);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  }

  app.get("/api/catalog/:taxonomySlug/:termSlug", (req, res) =>
    handleTermArchive(req.params.taxonomySlug, req.params.termSlug, req, res)
  );
  app.get("/api/catalog/category/:termSlug", (req, res) =>
    handleTermArchive("category", req.params.termSlug, req, res)
  );
  app.get("/api/catalog/tag/:termSlug", (req, res) =>
    handleTermArchive("tag", req.params.termSlug, req, res)
  );

  // ────────────────────────────────────────────────────────────────────────────
  // Public: Product terms
  // ────────────────────────────────────────────────────────────────────────────
  app.get("/api/catalog/product/:productId/terms", async (req, res) => {
    try {
      const cacheKey = `product-terms:${req.params.productId}`;
      const cached = getCached(cacheKey);
      if (cached) return res.json(cached);
      const terms = await catalogStorage.getTermsForProduct(req.params.productId);
      setCache(cacheKey, terms);
      res.json(terms);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // ────────────────────────────────────────────────────────────────────────────
  // Public: Related products
  // ────────────────────────────────────────────────────────────────────────────
  app.get("/api/catalog/related/:productId", async (req, res) => {
    try {
      const { productId } = req.params;
      const limit = Math.min(20, parseInt(String(req.query.limit ?? "6")));
      const cacheKey = `related:${productId}:${limit}`;
      const cached = getCached(cacheKey);
      if (cached) return res.json(cached);

      const current = getCartFromStore(productId);
      if (!current) return res.json([]);

      const currentTerms = await catalogStorage.getTermsForProduct(productId);
      const termIds = currentTerms.map((t) => t.id);

      const candidateIdSets = await Promise.all(
        termIds.map((tid) => catalogStorage.getProductIdsForTerm(tid))
      );
      const candidateIds = Array.from(new Set(candidateIdSets.flat())).filter((id) => id !== productId);

      // Score candidates
      const scored: { cart: any; score: number }[] = candidateIds
        .map((id) => {
          const cart = getCartFromStore(id);
          if (!cart) return null;
          let score = scoreRelated(current, cart, currentTerms);
          // Shared terms bonus
          const sharedTerms = currentTerms.filter((t) => candidateIds.includes(id));
          const primaryTerm = currentTerms.find((t) => (t as any).is_primary);
          if (primaryTerm) {
            catalogStorage.getProductIdsForTerm(primaryTerm.id).then((ids) => {
              if (ids.includes(id)) score += 8;
            });
          }
          return { cart, score };
        })
        .filter((x): x is { cart: any; score: number } => x !== null);

      // If few taxonomy-related products, fill from same make
      if (scored.length < limit) {
        const all = getAllCarts();
        for (const cart of all) {
          if (cart._id === productId) continue;
          if (scored.some((s) => s.cart._id === cart._id)) continue;
          const score = scoreRelated(current, cart, currentTerms);
          if (score > 0) scored.push({ cart, score });
          if (scored.length >= limit * 3) break;
        }
      }

      scored.sort((a, b) => b.score - a.score);
      const result = scored.slice(0, limit);
      setCache(cacheKey, result);
      res.json(result);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // ────────────────────────────────────────────────────────────────────────────
  // Admin: Taxonomies CRUD
  // ────────────────────────────────────────────────────────────────────────────
  app.get("/api/admin/catalog/taxonomies", async (_req, res) => {
    try {
      res.json(await catalogStorage.listTaxonomies());
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.post("/api/admin/catalog/taxonomies", async (req, res) => {
    try {
      const parsed = CreateTaxonomySchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
      const taxonomy = await catalogStorage.createTaxonomy(parsed.data);
      clearCache("taxonomies");
      res.status(201).json(taxonomy);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.put("/api/admin/catalog/taxonomies/:id", async (req, res) => {
    try {
      const parsed = UpdateTaxonomySchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
      const taxonomy = await catalogStorage.updateTaxonomy(Number(req.params.id), parsed.data);
      if (!taxonomy) return res.status(404).json({ error: "Not found" });
      clearCache();
      res.json(taxonomy);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.delete("/api/admin/catalog/taxonomies/:id", async (req, res) => {
    try {
      const ok = await catalogStorage.deleteTaxonomy(Number(req.params.id));
      if (!ok) return res.status(404).json({ error: "Not found" });
      clearCache();
      res.json({ success: true });
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  // ────────────────────────────────────────────────────────────────────────────
  // Admin: Terms CRUD
  // ────────────────────────────────────────────────────────────────────────────
  app.get("/api/admin/catalog/taxonomies/:taxonomyId/terms", async (req, res) => {
    try {
      const terms = await catalogStorage.getTermsWithCounts(Number(req.params.taxonomyId));
      res.json(terms);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.post("/api/admin/catalog/taxonomies/:taxonomyId/terms", async (req, res) => {
    try {
      const parsed = CreateTermSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
      const term = await catalogStorage.createTerm(Number(req.params.taxonomyId), parsed.data);
      clearCache();
      res.status(201).json(term);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.put("/api/admin/catalog/terms/:id", async (req, res) => {
    try {
      const parsed = UpdateTermSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
      const term = await catalogStorage.updateTerm(Number(req.params.id), parsed.data);
      if (!term) return res.status(404).json({ error: "Not found" });
      clearCache();
      res.json(term);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.delete("/api/admin/catalog/terms/:id", async (req, res) => {
    try {
      const ok = await catalogStorage.deleteTerm(Number(req.params.id));
      if (!ok) return res.status(404).json({ error: "Not found" });
      clearCache();
      res.json({ success: true });
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  // ────────────────────────────────────────────────────────────────────────────
  // Admin: Product ↔ Term assignments
  // ────────────────────────────────────────────────────────────────────────────
  app.get("/api/admin/catalog/products/:productId/terms", async (req, res) => {
    try {
      res.json(await catalogStorage.getTermsForProduct(req.params.productId));
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.post("/api/admin/catalog/products/:productId/terms", async (req, res) => {
    try {
      const parsed = AssignTermSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
      const pt = await catalogStorage.assignTerm(
        req.params.productId, parsed.data.term_id, parsed.data.is_primary ?? false
      );
      clearCache(`product-terms:${req.params.productId}`);
      clearCache(`related:${req.params.productId}`);
      res.status(201).json(pt);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.delete("/api/admin/catalog/products/:productId/terms/:termId", async (req, res) => {
    try {
      const ok = await catalogStorage.removeTerm(req.params.productId, Number(req.params.termId));
      if (!ok) return res.status(404).json({ error: "Not found" });
      clearCache(`product-terms:${req.params.productId}`);
      clearCache(`related:${req.params.productId}`);
      res.json({ success: true });
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  // Search products for the admin assignment UI
  app.get("/api/admin/catalog/search-products", (req, res) => {
    try {
      const q = String(req.query.q ?? "").toLowerCase();
      const all = getAllCarts();
      const results = q
        ? all
            .filter((c) => {
              const name = `${c.cartType?.make ?? ""} ${c.cartType?.model ?? ""} ${c.cartAttributes?.cartColor ?? ""}`.toLowerCase();
              return name.includes(q);
            })
            .slice(0, 20)
        : all.slice(0, 20);
      res.json(results.map((c) => ({
        _id: c._id,
        label: `${c.cartType?.make ?? ""} ${c.cartType?.model ?? ""} ${c.cartAttributes?.cartColor ?? ""} (${c.cartType?.year ?? ""})`,
        imageUrl: Array.isArray(c.imageUrls) && c.imageUrls.length > 0 ? c.imageUrls[0] : null,
      })));
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });
}
