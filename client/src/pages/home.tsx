import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Phone, ChevronRight, Zap, Shield, MapPin, Truck, Award, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { CartCard, CartCardSkeleton } from "@/components/cart-card";
import type { CartsResponse, Store } from "@shared/schema";
import { PHONE_NUMBER, PHONE_TEL } from "@/lib/constants";
import { DEALERSHIPS } from "@/data/dealerships";
import heroBg from "@assets/TIGON_USA_1770662360553.png";

function getDealerSlug(store: Store): string | undefined {
  const city = store.address.city?.toLowerCase().trim() ?? "";
  const found = DEALERSHIPS.find(
    (d) => d.city.toLowerCase() === city
  );
  return found?.slug;
}

interface SlugMap {
  slugToId: Record<string, string>;
  idToSlug: Record<string, string>;
}

export default function Home() {
  const { data: featured, isLoading: featuredLoading } = useQuery<CartsResponse>({
    queryKey: ["/api/carts?pageNumber=0&pageSize=16&isNew=true"],
  });

  const { data: stores } = useQuery<Store[]>({
    queryKey: ["/api/stores"],
  });

  const { data: brands } = useQuery<Array<{ key: string; label: string }>>({
    queryKey: ["/api/brands"],
  });

  const { data: slugMap } = useQuery<SlugMap>({
    queryKey: ["/api/slug-map"],
  });

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt="TIGON USA Golf Cart Showroom"
            className="w-full h-full object-cover"
            fetchpriority="high"
            decoding="sync"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24 relative">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-6" data-testid="badge-hero-tag">
              <Zap className="h-3 w-3 mr-1" />
              Premium Golf Cart Dealership
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6" data-testid="text-hero-title">
              <span className="text-white">TIGON USA</span>
              <span className="text-red-400 block mt-1">Active Dealership<br/>Golf Cart Inventory Resource</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mb-8 leading-relaxed" data-testid="text-hero-description">
              Browse our extensive inventory of new and used golf carts from top brands.
              Street legal, electric, gas, and more — available at locations across the East Coast.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/inventory">
                <Button size="lg" data-testid="button-browse-inventory">
                  Browse Inventory
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
              <a href={PHONE_TEL}>
                <Button variant="outline" size="lg" className="backdrop-blur-sm bg-white/10 border-white/30 text-white" data-testid="button-hero-call">
                  <Phone className="h-4 w-4 mr-2" />
                  {PHONE_NUMBER}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 border-b">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, label: "Nationwide Delivery", desc: "We ship across the US" },
              { icon: Shield, label: "Warranty Included", desc: "Coverage on all carts" },
              { icon: Award, label: "Top Brands", desc: "Denago, Evolution & more" },
              { icon: Headphones, label: "Expert Support", desc: "Call us anytime" },
            ].map((item) => (
              <div key={item.label} className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-sm font-semibold">{item.label}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {brands && brands.length > 0 && (
        <section className="py-12 border-b" data-testid="section-brands">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold">Shop By Golf Cart Brand</h2>
                <p className="text-sm text-muted-foreground mt-1">Browse golf carts from top manufacturers</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {brands.map((brand) => (
                <Link key={brand.key} href={`/inventory?make=${encodeURIComponent(brand.label)}`}>
                  <Button variant="outline" className="h-auto py-2.5 px-5" data-testid={`button-brand-${brand.key}`}>
                    {brand.label}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="py-12" data-testid="section-featured">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Latest Inventory</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {featured?.totalCarts
                  ? `${featured.totalCarts.toLocaleString()} golf carts available`
                  : "Browse our selection"}
              </p>
            </div>
            <Link href="/inventory">
              <Button variant="outline" data-testid="button-view-all">
                View All
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {featuredLoading
              ? Array.from({ length: 8 }).map((_, i) => <CartCardSkeleton key={i} />)
              : featured?.carts.slice(0, 8).map((cart) => <CartCard key={cart._id} cart={cart} slug={slugMap?.idToSlug[cart._id]} />)}
          </div>
        </div>
      </section>
      {stores && stores.length > 0 && (
        <section className="py-12 border-t" data-testid="section-locations">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold">Our Locations</h2>
              <p className="text-sm text-muted-foreground mt-1">Visit us at one of our dealerships</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {stores.map((store) => {
                const slug = getDealerSlug(store);
                const inner = (
                  <Card
                    key={store.storeId}
                    className={`p-4 hover-elevate h-full${slug ? " cursor-pointer" : ""}`}
                    data-testid={`card-store-${store.storeId}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center">
                        <MapPin className="h-4 w-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-sm">{store.name}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {store.address.address1}
                          {store.address.address2 ? `, ${store.address.address2}` : ""}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {store.address.city}, {store.address.state} {store.address.postalCode}
                        </p>
                        {slug && (
                          <span className="inline-flex items-center gap-0.5 text-xs text-primary mt-1.5 font-medium">
                            View Location <ChevronRight className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                    </div>
                  </Card>
                );
                return slug ? (
                  <Link key={store.storeId} href={`/${slug}`} className="block">
                    {inner}
                  </Link>
                ) : (
                  <div key={store.storeId}>{inner}</div>
                );
              })}
            </div>
          </div>
        </section>
      )}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Golf Cart?</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Our experts are standing by to help you find the perfect cart. Call now to learn about
            our current inventory, pricing, and financing options.
          </p>
          <a href={PHONE_TEL}>
            <Button variant="secondary" size="lg" data-testid="button-cta-call">
              <Phone className="h-5 w-5 mr-2" />
              Call {PHONE_NUMBER}
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
