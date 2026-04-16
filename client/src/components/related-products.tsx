import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatPrice, getAllCartImages, buildCartTitle } from "@/lib/constants";
import type { Cart } from "@shared/schema";

interface RelatedProductsProps {
  productId: string;
  limit?: number;
}

interface RelatedResult {
  cart: Cart;
  score: number;
}

export function RelatedProducts({ productId, limit = 4 }: RelatedProductsProps) {
  const { data, isLoading } = useQuery<RelatedResult[]>({
    queryKey: [`/api/catalog/related/${productId}?limit=${limit}`],
    enabled: !!productId,
  });

  if (isLoading) {
    return (
      <div>
        <h2 className="text-lg font-bold mb-4">Related Vehicles</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Array.from({ length: limit }).map((_, i) => (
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

  if (!data || data.length === 0) return null;

  return (
    <div data-testid="related-products">
      <h2 className="text-lg font-bold mb-4">Related Vehicles</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {data.map(({ cart }) => {
          const make = cart.cartType?.make ?? "";
          const model = cart.cartType?.model ?? "";
          const color = cart.cartAttributes?.cartColor ?? "";
          const title = buildCartTitle(make, model, color);
          const CURRENT_YEAR = new Date().getFullYear();
          const rYear = cart.cartType?.year ? Number(cart.cartType.year) : null;
          const isUsed = cart.isUsed === true || (rYear !== null && rYear < CURRENT_YEAR);
          const images = getAllCartImages(cart.imageUrls);
          const price = formatPrice(cart.retailPrice);

          return (
            <Link key={cart._id} href={`/golfcart/${cart._id}`}>
              <div
                className="group border rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                data-testid={`related-cart-${cart._id}`}
              >
                <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                  <img
                    src={images[0]}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "https://tigongolfcarts.com/wp-content/uploads/2024/11/TIGON-GOLF-CARTS-IMAGES-COMING-SOON.jpg";
                    }}
                  />
                  <div className="absolute top-1.5 left-1.5">
                    <Badge variant={isUsed ? "secondary" : "default"} className="text-[10px] px-1.5 py-0">
                      {isUsed ? "Used" : "New"}
                    </Badge>
                  </div>
                </div>
                <div className="p-2.5 space-y-1">
                  <p className="text-xs font-semibold leading-tight line-clamp-2">{title}</p>
                  {cart.cartType?.year && (
                    <p className="text-[11px] text-muted-foreground">{cart.cartType.year}</p>
                  )}
                  <p className="text-xs font-bold text-primary">{price}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
