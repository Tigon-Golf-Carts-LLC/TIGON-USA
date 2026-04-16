import { useQuery } from "@tanstack/react-query";
import { useParams, Link, useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronRight, Home } from "lucide-react";
import { CartCard } from "@/components/cart-card";
import type { TermArchiveResponse } from "@shared/catalog-schema";
import type { CartsResponse } from "@shared/schema";

interface Props {
  taxonomySlug?: string;
  termSlug?: string;
  mode?: "category" | "tag" | "full";
}

function useArchiveParams(mode: "category" | "tag" | "full") {
  const { taxonomySlug, termSlug } = useParams<{ taxonomySlug: string; termSlug: string }>();
  const { termSlug: termSlugOnly } = useParams<{ termSlug: string }>();
  if (mode === "category") return { taxonomySlug: "category", termSlug: termSlugOnly };
  if (mode === "tag") return { taxonomySlug: "tag", termSlug: termSlugOnly };
  return { taxonomySlug: taxonomySlug ?? "", termSlug: termSlug ?? "" };
}

interface SlugMap { slugToId: Record<string, string>; idToSlug: Record<string, string> }

export default function TaxonomyArchive({ mode = "full" }: Props) {
  const params = useArchiveParams(mode);
  const [, navigate] = useLocation();
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("latest");

  const apiPath = mode === "category"
    ? `/api/catalog/category/${params.termSlug}`
    : mode === "tag"
    ? `/api/catalog/tag/${params.termSlug}`
    : `/api/catalog/${params.taxonomySlug}/${params.termSlug}`;

  const { data, isLoading, error } = useQuery<TermArchiveResponse>({
    queryKey: [`${apiPath}?page=${page}&pageSize=12&sort=${sort}`],
    enabled: !!(params.termSlug),
  });

  const { data: slugMap } = useQuery<SlugMap>({ queryKey: ["/api/slug-map"] });

  useEffect(() => {
    if (data?.redirect) {
      navigate(data.redirect);
    }
  }, [data?.redirect]);

  useEffect(() => {
    if (data?.term) {
      const seoTitle = data.term.seo_title || `${data.term.name} — ${data.taxonomy.name} | TIGON USA`;
      const seoDesc = data.term.seo_description || `Browse ${data.term.name} golf carts at TIGON USA. ${data.total ?? ""} vehicles available.`;
      document.title = seoTitle;
      document.querySelector('meta[name="description"]')?.setAttribute("content", seoDesc);
    }
  }, [data]);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="aspect-[4/3] rounded-md" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !data || (data as any).error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Category Not Found</h1>
        <p className="text-muted-foreground mb-6">This taxonomy term doesn't exist or may have been moved.</p>
        <Link href="/inventory"><Button>Browse All Inventory</Button></Link>
      </div>
    );
  }

  const { taxonomy, term, products, total, totalPages, breadcrumbs, children } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      {/* Canonical */}
      {data.canonical && (
        <link rel="canonical" href={data.canonical} />
      )}

      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1 text-sm text-muted-foreground flex-wrap" aria-label="Breadcrumb">
        {breadcrumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" />}
            {crumb.slug && i < breadcrumbs.length - 1 ? (
              <Link href={crumb.slug} className="hover:text-foreground transition-colors flex items-center gap-1">
                {i === 0 && <Home className="h-3.5 w-3.5" />}
                {crumb.name}
              </Link>
            ) : (
              <span className="text-foreground font-medium">{crumb.name}</span>
            )}
          </span>
        ))}
      </nav>

      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">{taxonomy.name}</Badge>
        </div>
        <h1 className="text-3xl font-bold">{term.name}</h1>
        {term.description && (
          <p className="text-muted-foreground max-w-2xl">{term.description}</p>
        )}
        <p className="text-sm text-muted-foreground">{total} vehicle{total !== 1 ? "s" : ""} found</p>
      </div>

      {/* Child terms */}
      {children.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Sub-categories</p>
          <div className="flex flex-wrap gap-2">
            {children.map((child) => (
              <Link
                key={child.id}
                href={`/catalog/${taxonomy.slug}/${child.slug}`}
              >
                <Badge variant="outline" className="cursor-pointer hover:bg-accent transition-colors text-sm px-3 py-1">
                  {child.name}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <p className="text-sm text-muted-foreground">
          Page {page} of {totalPages}
        </p>
        <Select value={sort} onValueChange={(v) => { setSort(v); setPage(1); }}>
          <SelectTrigger className="w-44" data-testid="select-sort">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="latest">Latest</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="name-asc">Name A–Z</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Product grid */}
      {products.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-muted-foreground">No vehicles found in this category.</p>
          <Link href="/inventory"><Button variant="outline" className="mt-4">Browse All Inventory</Button></Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((cart: any) => {
            const slug = slugMap?.idToSlug[cart._id] ?? cart._id;
            return <CartCard key={cart._id} cart={cart} slug={slug} />;
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            data-testid="button-prev-page"
          >
            Previous
          </Button>
          {Array.from({ length: Math.min(totalPages, 7) }).map((_, i) => {
            const pageNum = totalPages <= 7 ? i + 1 : page <= 4 ? i + 1 : page + i - 3;
            if (pageNum < 1 || pageNum > totalPages) return null;
            return (
              <Button
                key={pageNum}
                variant={pageNum === page ? "default" : "outline"}
                size="sm"
                onClick={() => setPage(pageNum)}
              >
                {pageNum}
              </Button>
            );
          })}
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            data-testid="button-next-page"
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
