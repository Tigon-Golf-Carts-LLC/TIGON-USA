import { Pool } from "pg";
import type {
  Taxonomy, Term, TermWithTaxonomy, ProductTerm, TermRedirect,
  CreateTaxonomy, UpdateTaxonomy, CreateTerm, UpdateTerm,
} from "../shared/catalog-schema";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

async function uniqueSlug(table: string, baseSlug: string, extraWhere = "", excludeId?: number): Promise<string> {
  let slug = baseSlug;
  let i = 2;
  while (true) {
    const idClause = excludeId ? ` AND id != ${excludeId}` : "";
    const res = await pool.query(
      `SELECT id FROM ${table} WHERE slug = $1${extraWhere}${idClause}`,
      [slug]
    );
    if (res.rows.length === 0) return slug;
    slug = `${baseSlug}-${i++}`;
  }
}

export const catalogStorage = {
  // ── Taxonomies ────────────────────────────────────────────────────────────

  async listTaxonomies(): Promise<Taxonomy[]> {
    const res = await pool.query(
      "SELECT * FROM taxonomies ORDER BY name ASC"
    );
    return res.rows;
  },

  async getTaxonomyBySlug(slug: string): Promise<Taxonomy | null> {
    const res = await pool.query("SELECT * FROM taxonomies WHERE slug = $1", [slug]);
    return res.rows[0] ?? null;
  },

  async getTaxonomyById(id: number): Promise<Taxonomy | null> {
    const res = await pool.query("SELECT * FROM taxonomies WHERE id = $1", [id]);
    return res.rows[0] ?? null;
  },

  async createTaxonomy(data: CreateTaxonomy): Promise<Taxonomy> {
    const base = slugify(data.slug || data.name);
    const slug = await uniqueSlug("taxonomies", base);
    const res = await pool.query(
      `INSERT INTO taxonomies (name, slug, description, type)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [data.name, slug, data.description ?? null, data.type]
    );
    return res.rows[0];
  },

  async updateTaxonomy(id: number, data: UpdateTaxonomy): Promise<Taxonomy | null> {
    const existing = await this.getTaxonomyById(id);
    if (!existing) return null;
    const name = data.name ?? existing.name;
    let slug = existing.slug;
    if (data.slug || data.name) {
      const base = slugify(data.slug || data.name || existing.name);
      slug = await uniqueSlug("taxonomies", base, "", id);
    }
    const res = await pool.query(
      `UPDATE taxonomies SET name=$1, slug=$2, description=$3, type=$4, updated_at=NOW()
       WHERE id=$5 RETURNING *`,
      [name, slug, data.description ?? existing.description, data.type ?? existing.type, id]
    );
    return res.rows[0];
  },

  async deleteTaxonomy(id: number): Promise<boolean> {
    const res = await pool.query("DELETE FROM taxonomies WHERE id=$1", [id]);
    return (res.rowCount ?? 0) > 0;
  },

  // ── Terms ─────────────────────────────────────────────────────────────────

  async listTerms(taxonomyId: number): Promise<Term[]> {
    const res = await pool.query(
      "SELECT * FROM terms WHERE taxonomy_id=$1 ORDER BY sort_order ASC, name ASC",
      [taxonomyId]
    );
    return res.rows;
  },

  async getTermBySlug(taxonomyId: number, slug: string): Promise<Term | null> {
    const res = await pool.query(
      "SELECT * FROM terms WHERE taxonomy_id=$1 AND slug=$2",
      [taxonomyId, slug]
    );
    return res.rows[0] ?? null;
  },

  async getTermById(id: number): Promise<Term | null> {
    const res = await pool.query("SELECT * FROM terms WHERE id=$1", [id]);
    return res.rows[0] ?? null;
  },

  async getTermWithTaxonomy(taxonomySlug: string, termSlug: string): Promise<TermWithTaxonomy | null> {
    const res = await pool.query(
      `SELECT t.*, tx.slug AS taxonomy_slug, tx.name AS taxonomy_name, tx.type AS taxonomy_type,
              COUNT(pt.product_id)::int AS product_count
       FROM terms t
       JOIN taxonomies tx ON tx.id = t.taxonomy_id
       LEFT JOIN product_terms pt ON pt.term_id = t.id
       WHERE tx.slug=$1 AND t.slug=$2
       GROUP BY t.id, tx.slug, tx.name, tx.type`,
      [taxonomySlug, termSlug]
    );
    if (!res.rows[0]) return null;
    const term = res.rows[0];
    const children = await pool.query(
      "SELECT * FROM terms WHERE parent_id=$1 ORDER BY sort_order ASC, name ASC",
      [term.id]
    );
    term.children = children.rows;
    if (term.parent_id) {
      const parent = await pool.query("SELECT * FROM terms WHERE id=$1", [term.parent_id]);
      term.parent = parent.rows[0] ?? null;
    } else {
      term.parent = null;
    }
    return term;
  },

  async createTerm(taxonomyId: number, data: CreateTerm): Promise<Term> {
    const base = slugify(data.slug || data.name);
    const slug = await uniqueSlug("terms", base, ` AND taxonomy_id=${taxonomyId}`);
    const res = await pool.query(
      `INSERT INTO terms (taxonomy_id, name, slug, description, parent_id, seo_title, seo_description, seo_keywords, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [taxonomyId, data.name, slug, data.description ?? null, data.parent_id ?? null,
       data.seo_title ?? null, data.seo_description ?? null, data.seo_keywords ?? null,
       data.sort_order ?? 0]
    );
    return res.rows[0];
  },

  async updateTerm(id: number, data: UpdateTerm): Promise<Term | null> {
    const existing = await this.getTermById(id);
    if (!existing) return null;
    let slug = existing.slug;
    if (data.slug || data.name) {
      const base = slugify(data.slug || data.name || existing.name);
      const newSlug = await uniqueSlug("terms", base, ` AND taxonomy_id=${existing.taxonomy_id}`, id);
      if (newSlug !== existing.slug) {
        await pool.query(
          `INSERT INTO term_redirects (taxonomy_id, old_slug, new_slug)
           VALUES ($1,$2,$3) ON CONFLICT (taxonomy_id, old_slug) DO UPDATE SET new_slug=$3`,
          [existing.taxonomy_id, existing.slug, newSlug]
        );
      }
      slug = newSlug;
    }
    const res = await pool.query(
      `UPDATE terms SET name=$1, slug=$2, description=$3, parent_id=$4, seo_title=$5,
       seo_description=$6, seo_keywords=$7, sort_order=$8, updated_at=NOW()
       WHERE id=$9 RETURNING *`,
      [data.name ?? existing.name, slug, data.description ?? existing.description,
       data.parent_id !== undefined ? data.parent_id : existing.parent_id,
       data.seo_title ?? existing.seo_title, data.seo_description ?? existing.seo_description,
       data.seo_keywords ?? existing.seo_keywords, data.sort_order ?? existing.sort_order, id]
    );
    return res.rows[0];
  },

  async deleteTerm(id: number): Promise<boolean> {
    const res = await pool.query("DELETE FROM terms WHERE id=$1", [id]);
    return (res.rowCount ?? 0) > 0;
  },

  // ── Product ↔ Term assignments ────────────────────────────────────────────

  async getTermsForProduct(productId: string): Promise<TermWithTaxonomy[]> {
    const res = await pool.query(
      `SELECT t.*, tx.slug AS taxonomy_slug, tx.name AS taxonomy_name, tx.type AS taxonomy_type,
              pt.is_primary
       FROM product_terms pt
       JOIN terms t ON t.id = pt.term_id
       JOIN taxonomies tx ON tx.id = t.taxonomy_id
       WHERE pt.product_id=$1
       ORDER BY tx.type, t.name`,
      [productId]
    );
    return res.rows;
  },

  async getProductIdsForTerm(termId: number): Promise<string[]> {
    const res = await pool.query(
      "SELECT product_id FROM product_terms WHERE term_id=$1",
      [termId]
    );
    return res.rows.map((r) => r.product_id);
  },

  async assignTerm(productId: string, termId: number, isPrimary = false): Promise<ProductTerm> {
    const res = await pool.query(
      `INSERT INTO product_terms (product_id, term_id, is_primary)
       VALUES ($1,$2,$3)
       ON CONFLICT (product_id, term_id) DO UPDATE SET is_primary=$3
       RETURNING *`,
      [productId, termId, isPrimary]
    );
    if (isPrimary) {
      const term = await this.getTermById(termId);
      if (term) {
        await pool.query(
          `UPDATE product_terms pt
           SET is_primary=FALSE
           FROM terms t
           WHERE pt.term_id=t.id AND t.taxonomy_id=$1 AND pt.product_id=$2 AND pt.term_id!=$3`,
          [term.taxonomy_id, productId, termId]
        );
      }
    }
    return res.rows[0];
  },

  async removeTerm(productId: string, termId: number): Promise<boolean> {
    const res = await pool.query(
      "DELETE FROM product_terms WHERE product_id=$1 AND term_id=$2",
      [productId, termId]
    );
    return (res.rowCount ?? 0) > 0;
  },

  async replaceAllTerms(productId: string, termIds: number[]): Promise<void> {
    await pool.query("DELETE FROM product_terms WHERE product_id=$1", [productId]);
    for (const termId of termIds) {
      await pool.query(
        "INSERT INTO product_terms (product_id, term_id, is_primary) VALUES ($1,$2,FALSE) ON CONFLICT DO NOTHING",
        [productId, termId]
      );
    }
  },

  // ── Redirects ─────────────────────────────────────────────────────────────

  async findRedirect(taxonomyId: number, oldSlug: string): Promise<TermRedirect | null> {
    const res = await pool.query(
      "SELECT * FROM term_redirects WHERE taxonomy_id=$1 AND old_slug=$2",
      [taxonomyId, oldSlug]
    );
    return res.rows[0] ?? null;
  },

  // ── Stats ─────────────────────────────────────────────────────────────────

  async getTermsWithCounts(taxonomyId: number): Promise<(Term & { product_count: number })[]> {
    const res = await pool.query(
      `SELECT t.*, COUNT(pt.product_id)::int AS product_count
       FROM terms t
       LEFT JOIN product_terms pt ON pt.term_id = t.id
       WHERE t.taxonomy_id=$1
       GROUP BY t.id
       ORDER BY t.sort_order ASC, t.name ASC`,
      [taxonomyId]
    );
    return res.rows;
  },

  async getAllProductTermCounts(): Promise<Record<string, number>> {
    const res = await pool.query(
      "SELECT product_id, COUNT(*)::int AS cnt FROM product_terms GROUP BY product_id"
    );
    return Object.fromEntries(res.rows.map((r) => [r.product_id, r.cnt]));
  },
};
