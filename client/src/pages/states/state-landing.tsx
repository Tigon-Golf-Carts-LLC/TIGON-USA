import { useEffect } from "react";
import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import {
  Phone, ChevronRight, Zap, Shield, MapPin, Truck, Award, Headphones, CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CartCard, CartCardSkeleton } from "@/components/cart-card";
import { getStateBySlug } from "@/data/states";
import { DEALERSHIPS } from "@/data/dealerships";
import { COUNTY_MAP } from "@/data/counties";
import { PHONE_NUMBER, PHONE_TEL } from "@/lib/constants";
import type { CartsResponse, Store } from "@shared/schema";

import heroBg from "@assets/TIGON_USA_1770662360553.png";
import NotFound from "@/pages/not-found";

function getDealerSlug(store: Store): string | undefined {
  const city = store.address.city?.toLowerCase().trim() ?? "";
  return DEALERSHIPS.find((d) => d.city.toLowerCase() === city)?.slug;
}

const APPLY_URL = "https://tigongolfcarts.com/apply-for-financing/";

interface SlugMap {
  slugToId: Record<string, string>;
  idToSlug: Record<string, string>;
}

export default function StateLandingPage() {
  const { state: stateSlug } = useParams<{ state: string }>();
  const stateData = getStateBySlug(stateSlug || "");

  const { data: carts, isLoading } = useQuery<CartsResponse>({
    queryKey: [`/api/carts?pageNumber=0&pageSize=8`],
    enabled: !!stateData,
  });

  const { data: slugMap } = useQuery<SlugMap>({
    queryKey: ["/api/slug-map"],
    enabled: !!stateData,
  });

  const { data: stores } = useQuery<Store[]>({
    queryKey: ["/api/stores"],
    enabled: !!stateData,
  });

  const { data: brands } = useQuery<Array<{ key: string; label: string }>>({
    queryKey: ["/api/brands"],
    enabled: !!stateData,
  });

  useEffect(() => {
    if (!stateData) return;
    document.title = stateData.metaTitle;

    const setMeta = (sel: string, attr: string, val: string, content: string) => {
      let el = document.querySelector(sel);
      if (!el) {
        el = document.createElement("meta");
        (el as HTMLMetaElement).setAttribute(attr, val);
        document.head.appendChild(el);
      }
      (el as HTMLMetaElement).content = content;
    };

    setMeta('meta[name="description"]', "name", "description", stateData.metaDescription);
    setMeta('meta[property="og:title"]', "property", "og:title", stateData.metaTitle);
    setMeta('meta[property="og:description"]', "property", "og:description", stateData.metaDescription);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      (canonical as HTMLLinkElement).rel = "canonical";
      document.head.appendChild(canonical);
    }
    (canonical as HTMLLinkElement).href = `https://tigongolfcarts.com/${stateData.slug}`;
  }, [stateData]);

  if (!stateData) return <NotFound />;

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(stateData.mapQuery)}&output=embed&z=9`;

  return (
    <div>

      {/* ── HERO — matches home page exactly ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt={`TIGON USA Golf Carts serving ${stateData.name}`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24 relative">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-6" data-testid={`badge-state-tag-${stateData.slug}`}>
              <MapPin className="h-3 w-3 mr-1" />
              Serving {stateData.name} — {stateData.abbreviation}
            </Badge>

            {/* H1 */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6"
              data-testid={`text-state-h1-${stateData.slug}`}
            >
              <span className="text-white">TIGON USA</span>
              <span className="text-red-400 block mt-1">{stateData.h1}</span>
            </h1>

            {/* H2 */}
            <h2 className="text-lg sm:text-xl text-white/80 max-w-2xl mb-8 leading-relaxed font-normal">
              {stateData.intro.split(".")[0]}. Browse new &amp; used golf carts with 0% financing available.
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="/inventory">
                <Button size="lg" data-testid={`button-state-inventory-${stateData.slug}`}>
                  Browse Inventory
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
              <a href={PHONE_TEL}>
                <Button
                  variant="outline"
                  size="lg"
                  className="backdrop-blur-sm bg-white/10 border-white/30 text-white"
                  data-testid={`button-state-call-${stateData.slug}`}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  {PHONE_NUMBER}
                </Button>
              </a>
              <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                <Button
                  variant="outline"
                  size="lg"
                  className="backdrop-blur-sm bg-white/10 border-white/30 text-white"
                  data-testid={`button-state-apply-${stateData.slug}`}
                >
                  Apply for 0% Financing
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES BAR — matches home page ── */}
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
                {/* H3 */}
                <h3 className="text-sm font-semibold">{item.label}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY [STATE] — H4 ── */}
      <section className="py-12 border-b">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              {/* H4 */}
              <h4
                className="text-2xl font-bold mb-4"
                data-testid={`text-state-h4-${stateData.slug}`}
              >
                Why Golf Carts Are Popular in {stateData.name}
              </h4>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {stateData.intro}
              </p>
              <ul className="space-y-2">
                {stateData.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              {/* H5 — Map */}
              <h5
                className="text-lg font-semibold mb-3"
                data-testid={`text-state-h5-${stateData.slug}`}
              >
                Golf Cart Communities in {stateData.name}
              </h5>
              <div className="rounded-xl overflow-hidden border aspect-video w-full">
                <iframe
                  title={`Map of golf cart communities in ${stateData.name}`}
                  src={mapSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  data-testid={`iframe-map-${stateData.slug}`}
                />
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {stateData.cities.map((city, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 text-xs bg-muted px-2.5 py-1 rounded-full"
                    data-testid={`badge-city-${stateData.slug}-${i}`}
                  >
                    <MapPin className="h-3 w-3 text-primary" />
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BRANDS — matches home page ── */}
      {brands && brands.length > 0 && (
        <section className="py-12 border-b">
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
                  <Button variant="outline" className="h-auto py-2.5 px-5" data-testid={`button-brand-${brand.key}-${stateData.slug}`}>
                    {brand.label}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── INVENTORY — matches home page ── */}
      <section className="py-12" data-testid={`section-inventory-${stateData.slug}`}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Latest Inventory Near {stateData.name}</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {carts?.totalCarts
                  ? `${carts.totalCarts.toLocaleString()} golf carts available`
                  : "Browse our selection"}
              </p>
            </div>
            <Link href="/inventory">
              <Button variant="outline" data-testid={`button-view-all-${stateData.slug}`}>
                View All
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {isLoading
              ? Array.from({ length: 8 }).map((_, i) => <CartCardSkeleton key={i} />)
              : carts?.carts.slice(0, 8).map((cart) => (
                  <CartCard key={cart._id} cart={cart} slug={slugMap?.idToSlug[cart._id]} />
                ))}
          </div>
        </div>
      </section>

      {/* ── STORES — matches home page ── */}
      {stores && stores.length > 0 && (
        <section className="py-12 border-t">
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
                    data-testid={`card-store-${store.storeId}-${stateData.slug}`}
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

      {/* ── REGULATIONS — H6 ── */}
      <section className="py-10 border-t bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-3">
              <div className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-primary/10">
                <Shield className="h-4 w-4 text-primary" />
              </div>
              {/* H6 */}
              <h6
                className="text-base font-semibold"
                data-testid={`text-state-h6-${stateData.slug}`}
              >
                {stateData.name} Golf Cart Laws &amp; Requirements
              </h6>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed border-l-4 border-primary pl-4">
              {stateData.regulations}
            </p>
            <p className="text-xs text-muted-foreground mt-3">
              * Always verify current regulations with your local municipality or county.
            </p>
          </div>
        </div>
      </section>

      {/* ── COUNTIES ── */}
      {(() => {
        const abbr = stateData.abbreviation.toLowerCase();
        const countyMap = COUNTY_MAP[abbr] ?? {};
        const stateCounties = Object.values(countyMap).sort((a, b) => a.n.localeCompare(b.n));
        if (stateCounties.length === 0) return null;
        const suffix =
          stateData.abbreviation === "LA" ? "Parish"
          : stateData.abbreviation === "AK" ? "Borough"
          : stateData.abbreviation === "PR" ? "Municipality"
          : "County";
        function countyLabel(name: string): string {
          if (name.endsWith(", City of")) return name.replace(", City of", " City");
          if (name.endsWith(", City")) return name.replace(", City", " City");
          return name;
        }
        return (
          <section id="counties" className="py-14 border-t bg-muted/30">
            <div className="mx-auto max-w-7xl px-4">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="block w-1 h-6 rounded bg-primary" />
                    <span className="text-xs font-semibold uppercase tracking-widest text-primary">All {suffix}s</span>
                  </div>
                  <h2 className="text-2xl font-bold">
                    Browse Golf Carts by {suffix} in {stateData.name}
                  </h2>
                  <p className="text-muted-foreground mt-1 text-sm">
                    Select your {suffix.toLowerCase()} to see new and used golf cart inventory and local dealers near you.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary font-semibold text-sm px-4 py-2 rounded-full shrink-0">
                  <MapPin className="h-4 w-4" />
                  {stateCounties.length} {suffix}s
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
                {stateCounties.map((county) => (
                  <Link
                    key={county.sl}
                    href={`/${stateSlug}/${county.sl}`}
                    rel="follow"
                    className="group flex items-center gap-1.5 rounded-lg border bg-card px-3 py-2.5 text-sm font-medium transition-all hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-sm"
                    data-testid={`link-county-${county.sl}`}
                  >
                    <MapPin className="h-3 w-3 shrink-0 text-primary group-hover:text-primary-foreground transition-colors" />
                    <span className="truncate">{countyLabel(county.n)}</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* ── CTA — matches home page ── */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Find Your Golf Cart in {stateData.name}?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Our experts are standing by to help you find the perfect cart. Call now or apply for 0% financing on any new or used golf cart.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={PHONE_TEL}>
              <Button variant="secondary" size="lg" data-testid={`button-cta-call-${stateData.slug}`}>
                <Phone className="h-5 w-5 mr-2" />
                Call {PHONE_NUMBER}
              </Button>
            </a>
            <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                size="lg"
                className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
                data-testid={`button-cta-apply-${stateData.slug}`}
              >
                Apply for Financing
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
