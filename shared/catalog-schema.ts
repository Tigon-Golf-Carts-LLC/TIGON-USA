import { z } from "zod";

export const TaxonomyTypeSchema = z.enum(["category", "tag", "custom"]);
export type TaxonomyType = z.infer<typeof TaxonomyTypeSchema>;

export const TaxonomySchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
  description: z.string().nullable(),
  type: TaxonomyTypeSchema,
  created_at: z.string(),
  updated_at: z.string(),
});
export type Taxonomy = z.infer<typeof TaxonomySchema>;

export const TermSchema = z.object({
  id: z.number(),
  taxonomy_id: z.number(),
  name: z.string(),
  slug: z.string(),
  description: z.string().nullable(),
  parent_id: z.number().nullable(),
  seo_title: z.string().nullable(),
  seo_description: z.string().nullable(),
  seo_keywords: z.string().nullable(),
  sort_order: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type Term = z.infer<typeof TermSchema>;

export const TermWithTaxonomySchema = TermSchema.extend({
  taxonomy_slug: z.string(),
  taxonomy_name: z.string(),
  taxonomy_type: TaxonomyTypeSchema,
  product_count: z.number().optional(),
  children: z.array(TermSchema).optional(),
  parent: TermSchema.nullable().optional(),
});
export type TermWithTaxonomy = z.infer<typeof TermWithTaxonomySchema>;

export const ProductTermSchema = z.object({
  product_id: z.string(),
  term_id: z.number(),
  is_primary: z.boolean(),
  created_at: z.string(),
});
export type ProductTerm = z.infer<typeof ProductTermSchema>;

export const TermRedirectSchema = z.object({
  id: z.number(),
  taxonomy_id: z.number(),
  old_slug: z.string(),
  new_slug: z.string(),
  created_at: z.string(),
});
export type TermRedirect = z.infer<typeof TermRedirectSchema>;

export const CreateTaxonomySchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, hyphens only").optional(),
  description: z.string().optional(),
  type: TaxonomyTypeSchema,
});
export type CreateTaxonomy = z.infer<typeof CreateTaxonomySchema>;

export const UpdateTaxonomySchema = CreateTaxonomySchema.partial();
export type UpdateTaxonomy = z.infer<typeof UpdateTaxonomySchema>;

export const CreateTermSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, hyphens only").optional(),
  description: z.string().optional(),
  parent_id: z.number().nullable().optional(),
  seo_title: z.string().optional(),
  seo_description: z.string().optional(),
  seo_keywords: z.string().optional(),
  sort_order: z.number().optional(),
});
export type CreateTerm = z.infer<typeof CreateTermSchema>;

export const UpdateTermSchema = CreateTermSchema.partial();
export type UpdateTerm = z.infer<typeof UpdateTermSchema>;

export const AssignTermSchema = z.object({
  term_id: z.number(),
  is_primary: z.boolean().optional(),
});
export type AssignTerm = z.infer<typeof AssignTermSchema>;

export const TermArchiveResponseSchema = z.object({
  taxonomy: TaxonomySchema,
  term: TermWithTaxonomySchema,
  products: z.array(z.any()),
  total: z.number(),
  page: z.number(),
  pageSize: z.number(),
  totalPages: z.number(),
  breadcrumbs: z.array(z.object({ name: z.string(), slug: z.string().nullable() })),
  children: z.array(TermSchema),
  canonical: z.string(),
  redirect: z.string().optional(),
});
export type TermArchiveResponse = z.infer<typeof TermArchiveResponseSchema>;

export const RelatedProductSchema = z.object({
  cart: z.any(),
  score: z.number(),
});
export type RelatedProduct = z.infer<typeof RelatedProductSchema>;
