import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import {
  Phone, ChevronRight, MapPin, Truck, Shield, Award, Headphones,
  Star, ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CartCard, CartCardSkeleton } from "@/components/cart-card";
import { getDealershipBySlug } from "@/data/dealerships";
import type { CartsResponse, Store } from "@shared/schema";
import heroBg from "@assets/TIGON_USA_1770662360553.png";
import NotFound from "@/pages/not-found";

const APPLY_URL = "https://tigongolfcarts.com/apply-for-financing/";

interface SlugMap {
  slugToId: Record<string, string>;
  idToSlug: Record<string, string>;
}

export default function DealershipPage() {
  const [location] = useLocation();
  const slug = location.replace(/^\//, "").split("?")[0];
  const dealer = getDealershipBySlug(slug);

  const { data: stores } = useQuery<Store[]>({
    queryKey: ["/api/stores"],
    enabled: !!dealer,
  });

  const matchedStore = stores?.find(
    (s) => s.address.city?.toLowerCase().trim() === dealer?.city.toLowerCase().trim()
  );
  const storeId = matchedStore?.storeId;

  const newKey = storeId
    ? `/api/carts?pageNumber=0&pageSize=4&storeIds=${storeId}&isNew=true`
    : `/api/carts?pageNumber=0&pageSize=4&isNew=true`;

  const usedKey = storeId
    ? `/api/carts?pageNumber=0&pageSize=4&storeIds=${storeId}&isUsed=true`
    : `/api/carts?pageNumber=0&pageSize=4&isUsed=true`;

  const { data: newCarts, isLoading: newLoading } = useQuery<CartsResponse>({
    queryKey: [newKey],
    enabled: !!dealer && (!!storeId || !!stores),
  });

  const { data: usedCarts, isLoading: usedLoading } = useQuery<CartsResponse>({
    queryKey: [usedKey],
    enabled: !!dealer && (!!storeId || !!stores),
  });

  const isLocationFiltered = !!storeId;
  const totalCarts = (newCarts?.totalCarts ?? 0) + (usedCarts?.totalCarts ?? 0);

  const { data: slugMap } = useQuery<SlugMap>({
    queryKey: ["/api/slug-map"],
    enabled: !!dealer,
  });

  useEffect(() => {
    if (!dealer) return;
    document.title = `${dealer.name} | Golf Carts for Sale | TIGON USA`;
    const setMeta = (sel: string, attr: string, val: string, content: string) => {
      let el = document.querySelector(sel);
      if (!el) {
        el = document.createElement("meta");
        (el as HTMLMetaElement).setAttribute(attr, val);
        document.head.appendChild(el);
      }
      (el as HTMLMetaElement).content = content;
    };
    setMeta('meta[name="description"]', "name", "description",
      `Visit TIGON USA in ${dealer.city}, ${dealer.stateAbbr} at ${dealer.address}. Call ${dealer.phone} to browse new and used golf carts — 0% financing available.`
    );
    setMeta('meta[property="og:title"]', "property", "og:title", `${dealer.name} | TIGON USA`);
  }, [dealer]);

  if (!dealer) return <NotFound />;

  const mapSrc = `https://maps.google.com/maps?q=${dealer.lat},${dealer.lng}&output=embed&z=15`;

  return (
    <div>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt={`${dealer.name} Golf Cart Dealership`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24 relative">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-6" data-testid={`badge-dealer-tag-${dealer.slug}`}>
              <MapPin className="h-3 w-3 mr-1" />
              {dealer.city}, {dealer.stateAbbr}
            </Badge>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6"
              data-testid={`text-dealer-h1-${dealer.slug}`}
            >
              <span className="text-white">TIGON USA</span>
              <span className="text-red-400 block mt-1">Golf Carts for Sale in {dealer.city}, {dealer.stateAbbr}</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mb-3 leading-relaxed">
              Visit our {dealer.city} dealership for new &amp; used golf carts from top brands — street legal, electric, gas, and more.
            </p>
            <p className="text-base text-white/60 mb-8 flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" />
              {dealer.address}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a href={dealer.phoneTel}>
                <Button size="lg" data-testid={`button-dealer-call-${dealer.slug}`}>
                  <Phone className="h-4 w-4 mr-2" />
                  Call {dealer.phone}
                </Button>
              </a>
              <Link href="/inventory">
                <Button
                  variant="outline"
                  size="lg"
                  className="backdrop-blur-sm bg-white/10 border-white/30 text-white"
                  data-testid={`button-dealer-inventory-${dealer.slug}`}
                >
                  Browse Inventory
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
              <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                <Button
                  variant="outline"
                  size="lg"
                  className="backdrop-blur-sm bg-white/10 border-white/30 text-white"
                  data-testid={`button-dealer-apply-${dealer.slug}`}
                >
                  Apply for 0% Financing
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES BAR ── */}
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
                <p className="text-sm font-semibold">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INVENTORY ── */}
      <section className="py-12" data-testid={`section-inventory-${dealer.slug}`}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">
                {isLocationFiltered
                  ? `Inventory at Our ${dealer.city} Location`
                  : "Latest Inventory"}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {isLocationFiltered
                  ? `${totalCarts.toLocaleString()} golf carts at this location`
                  : "Browse our selection"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link href={isLocationFiltered && storeId ? `/inventory?storeIds=${storeId}&isNew=true` : "/inventory?isNew=true"}>
                <Button variant="outline" size="sm" data-testid={`button-view-new-${dealer.slug}`}>
                  View New
                </Button>
              </Link>
              <Link href={isLocationFiltered && storeId ? `/inventory?storeIds=${storeId}&isUsed=true` : "/inventory?isUsed=true"}>
                <Button variant="outline" size="sm" data-testid={`button-view-used-${dealer.slug}`}>
                  View Used
                </Button>
              </Link>
              <Link href={isLocationFiltered && storeId ? `/inventory?storeIds=${storeId}` : "/inventory"}>
                <Button variant="outline" size="sm" data-testid={`button-view-all-${dealer.slug}`}>
                  View All
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
          </div>

          {/* New vehicles row */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">New Golf Carts</h3>
              <Link href={isLocationFiltered && storeId ? `/inventory?storeIds=${storeId}&isNew=true` : "/inventory?isNew=true"}>
                <Button variant="ghost" size="sm" className="text-primary" data-testid={`button-all-new-${dealer.slug}`}>
                  See All New <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {newLoading
                ? Array.from({ length: 4 }).map((_, i) => <CartCardSkeleton key={i} />)
                : newCarts?.carts.length
                  ? newCarts.carts.slice(0, 4).map((cart) => (
                      <CartCard key={cart._id} cart={cart} slug={slugMap?.idToSlug[cart._id]} />
                    ))
                  : <p className="text-sm text-muted-foreground col-span-4">No new inventory available at this location.</p>
              }
            </div>
          </div>

          {/* Used vehicles row */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Used Golf Carts</h3>
              <Link href={isLocationFiltered && storeId ? `/inventory?storeIds=${storeId}&isUsed=true` : "/inventory?isUsed=true"}>
                <Button variant="ghost" size="sm" className="text-primary" data-testid={`button-all-used-${dealer.slug}`}>
                  See All Used <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {usedLoading
                ? Array.from({ length: 4 }).map((_, i) => <CartCardSkeleton key={i} />)
                : usedCarts?.carts.length
                  ? usedCarts.carts.slice(0, 4).map((cart) => (
                      <CartCard key={cart._id} cart={cart} slug={slugMap?.idToSlug[cart._id]} />
                    ))
                  : <p className="text-sm text-muted-foreground col-span-4">No used inventory available at this location.</p>
              }
            </div>
          </div>
        </div>
      </section>

      {/* ── LOCATION INFO + MAP ── */}
      <section className="py-12 border-b">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-2 gap-10 items-start">

            {/* Info card */}
            <div>
              <h2 className="text-2xl font-bold mb-6">
                Visit Our {dealer.city} Dealership
              </h2>

              <Card className="p-6 space-y-5">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="shrink-0 w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-0.5">Address</p>
                    <p className="text-sm text-muted-foreground">{dealer.address}</p>
                    <a
                      href={dealer.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-primary mt-1 hover:underline"
                      data-testid={`link-dealer-maps-${dealer.slug}`}
                    >
                      Get Directions <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="shrink-0 w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-0.5">Phone</p>
                    <a
                      href={dealer.phoneTel}
                      className="text-sm text-primary font-medium hover:underline"
                      data-testid={`link-dealer-phone-${dealer.slug}`}
                    >
                      {dealer.phone}
                    </a>
                  </div>
                </div>

                {/* Social links */}
                {(dealer.facebookUrl || dealer.youtubeUrl || dealer.pinterestUrl || dealer.googleReviewUrl) && (
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center">
                      <Star className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold mb-2">Follow &amp; Review Us</p>
                      <div className="flex flex-wrap gap-2">
                        {dealer.facebookUrl && (
                          <a
                            href={dealer.facebookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs bg-muted hover:bg-muted/70 px-3 py-1.5 rounded-full transition-colors"
                            data-testid={`link-dealer-fb-${dealer.slug}`}
                          >
                            Facebook
                          </a>
                        )}
                        {dealer.youtubeUrl && (
                          <a
                            href={dealer.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs bg-muted hover:bg-muted/70 px-3 py-1.5 rounded-full transition-colors"
                            data-testid={`link-dealer-yt-${dealer.slug}`}
                          >
                            YouTube
                          </a>
                        )}
                        {dealer.pinterestUrl && (
                          <a
                            href={dealer.pinterestUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs bg-muted hover:bg-muted/70 px-3 py-1.5 rounded-full transition-colors"
                            data-testid={`link-dealer-pin-${dealer.slug}`}
                          >
                            Pinterest
                          </a>
                        )}
                        {dealer.googleReviewUrl && (
                          <a
                            href={dealer.googleReviewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs bg-primary/10 text-primary hover:bg-primary/20 px-3 py-1.5 rounded-full transition-colors font-medium"
                            data-testid={`link-dealer-review-${dealer.slug}`}
                          >
                            ★ Leave a Review
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </Card>

              <div className="flex flex-wrap gap-3 mt-6">
                <a href={dealer.phoneTel}>
                  <Button size="lg" className="bg-destructive hover:bg-destructive/90 text-destructive-foreground" data-testid={`button-dealer-call2-${dealer.slug}`}>
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now — {dealer.phone}
                  </Button>
                </a>
                <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="lg" data-testid={`button-dealer-apply2-${dealer.slug}`}>
                    Apply for 0% Financing
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </a>
              </div>
            </div>

            {/* Map */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Find Us on the Map</h3>
              <div className="rounded-xl overflow-hidden border aspect-video w-full shadow-sm">
                <iframe
                  title={`Map of TIGON USA ${dealer.city}`}
                  src={mapSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  data-testid={`iframe-map-${dealer.slug}`}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Visit TIGON USA in {dealer.city}, {dealer.stateAbbr}
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Stop by our {dealer.city} showroom or call us today. Our team is ready to help you find the perfect golf cart with 0% financing options available.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={dealer.phoneTel}>
              <Button variant="secondary" size="lg" data-testid={`button-cta-call-${dealer.slug}`}>
                <Phone className="h-5 w-5 mr-2" />
                Call {dealer.phone}
              </Button>
            </a>
            <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                size="lg"
                className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
                data-testid={`button-cta-apply-${dealer.slug}`}
              >
                Apply for Financing
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </a>
            <a href={dealer.googleMapsUrl} target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                size="lg"
                className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
                data-testid={`button-cta-directions-${dealer.slug}`}
              >
                <MapPin className="h-4 w-4 mr-2" />
                Get Directions
              </Button>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
