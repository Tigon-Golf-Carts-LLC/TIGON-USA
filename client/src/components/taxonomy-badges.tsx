import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import type { TermWithTaxonomy } from "@shared/catalog-schema";

interface TaxonomyBadgesProps {
  productId: string;
}

export function TaxonomyBadges({ productId }: TaxonomyBadgesProps) {
  const { data: terms } = useQuery<TermWithTaxonomy[]>({
    queryKey: [`/api/catalog/product/${productId}/terms`],
    enabled: !!productId,
  });

  if (!terms || terms.length === 0) return null;

  const grouped = terms.reduce<Record<string, TermWithTaxonomy[]>>((acc, t) => {
    const key = t.taxonomy_name;
    if (!acc[key]) acc[key] = [];
    acc[key].push(t);
    return acc;
  }, {});

  return (
    <div className="space-y-2" data-testid="taxonomy-badges">
      {Object.entries(grouped).map(([taxName, taxTerms]) => (
        <div key={taxName} className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide min-w-fit">
            {taxName}:
          </span>
          {taxTerms.map((t) => {
            const archivePath = t.taxonomy_type === "category"
              ? `/category/${t.slug}`
              : t.taxonomy_type === "tag"
              ? `/tag/${t.slug}`
              : `/catalog/${t.taxonomy_slug}/${t.slug}`;
            return (
              <Link key={t.id} href={archivePath}>
                <Badge
                  variant={(t as any).is_primary ? "default" : "secondary"}
                  className="cursor-pointer hover:opacity-80 transition-opacity"
                  data-testid={`badge-term-${t.id}`}
                >
                  {t.name}
                  {(t as any).is_primary && (
                    <span className="ml-1 text-[10px] opacity-70">★</span>
                  )}
                </Badge>
              </Link>
            );
          })}
        </div>
      ))}
    </div>
  );
}
