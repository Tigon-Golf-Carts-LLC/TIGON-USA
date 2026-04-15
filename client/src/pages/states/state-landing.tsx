import { useEffect } from "react";
import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import {
  Phone, ChevronRight, MapPin, Zap, Shield, CheckCircle,
  Star, Building2, Wrench, Leaf, Users, Award
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CartCard, CartCardSkeleton } from "@/components/cart-card";
import { getStateBySlug } from "@/data/states";
import { PHONE_NUMBER, PHONE_TEL } from "@/lib/constants";
import type { CartsResponse } from "@shared/schema";
import heroBg from "@assets/TIGON_USA_1770662360553.png";
import NotFound from "@/pages/not-found";

const APPLY_URL = "https://tigongolfcarts.com/apply-for-financing/";

interface SlugMap {
  slugToId: Record<string, string>;
  idToSlug: Record<string, string>;
}

export default function StateLandingPage() {
  const { state: stateSlug } = useParams<{ state: string }>();
  const stateData = getStateBySlug(stateSlug || "");

  const { data: carts, isLoading } = useQuery<CartsResponse>({
    queryKey: [`/api/carts?pageNumber=0&pageSize=6&isNew=true`],
    enabled: !!stateData,
  });

  const { data: slugMap } = useQuery<SlugMap>({
    queryKey: ["/api/slug-map"],
    enabled: !!stateData,
  });

  useEffect(() => {
    if (!stateData) return;
    document.title = stateData.metaTitle;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      (metaDesc as HTMLMetaElement).name = "description";
      document.head.appendChild(metaDesc);
    }
    (metaDesc as HTMLMetaElement).content = stateData.metaDescription;

    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement("meta");
      (ogTitle as HTMLMetaElement).setAttribute("property", "og:title");
      document.head.appendChild(ogTitle);
    }
    (ogTitle as HTMLMetaElement).content = stateData.metaTitle;

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement("meta");
      (ogDesc as HTMLMetaElement).setAttribute("property", "og:description");
      document.head.appendChild(ogDesc);
    }
    (ogDesc as HTMLMetaElement).content = stateData.metaDescription;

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
    <div className="bg-background text-foreground">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden min-h-[540px] flex items-center" aria-label={`Golf Carts in ${stateData.name} hero`}>
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt={`TIGON USA Golf Carts serving ${stateData.name}`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24 w-full">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-5">
              <MapPin className="h-3 w-3 mr-1" />
              Serving {stateData.name} — {stateData.abbreviation}
            </Badge>

            {/* H1 */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-5 text-white"
              data-testid={`text-state-h1-${stateData.slug}`}
            >
              {stateData.h1}
            </h1>

            {/* H2 */}
            <h2 className="text-xl sm:text-2xl font-semibold text-green-400 mb-6">
              New &amp; Used Golf Carts — Street Legal, Electric, Gas &amp; Utility Models
            </h2>

            <p className="text-base sm:text-lg text-white/80 max-w-2xl mb-8 leading-relaxed">
              {stateData.intro.split(".")[0]}. Browse our full inventory with 0% financing available.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href={PHONE_TEL}>
                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white" data-testid={`button-hero-call-${stateData.slug}`}>
                  <Phone className="h-4 w-4 mr-2" />
                  Call {PHONE_NUMBER}
                </Button>
              </a>
              <Link href="/inventory">
                <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10" data-testid={`button-hero-inventory-${stateData.slug}`}>
                  Browse Inventory
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
              <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="secondary" data-testid={`button-hero-apply-${stateData.slug}`}>
                  Apply for 0% Financing
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section className="bg-green-600 dark:bg-green-700 py-5" aria-label="Key benefits">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white text-center">
            {[
              { icon: <Zap className="h-5 w-5 mx-auto mb-1" />, label: "500+ Carts In Stock" },
              { icon: <Award className="h-5 w-5 mx-auto mb-1" />, label: "0% Financing Available" },
              { icon: <Shield className="h-5 w-5 mx-auto mb-1" />, label: "Top Brand Selection" },
              { icon: <Wrench className="h-5 w-5 mx-auto mb-1" />, label: "Expert Sales Support" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                {item.icon}
                <span className="text-sm font-semibold">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT: H3 ── */}
      <section className="py-14 mx-auto max-w-7xl px-4" aria-labelledby="about-heading">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            {/* H3 */}
            <h3
              id="about-heading"
              className="text-2xl sm:text-3xl font-bold mb-4"
              data-testid={`text-state-h3-${stateData.slug}`}
            >
              Why Golf Carts Are Popular in {stateData.name}
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {stateData.intro}
            </p>
            <ul className="space-y-3">
              {stateData.highlights.map((highlight, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-sm">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: <Zap className="h-6 w-6 text-green-500" />, title: "Electric Models", desc: "Zero-emission carts for eco-conscious communities" },
              { icon: <Leaf className="h-6 w-6 text-green-500" />, title: "Street Legal", desc: "DOT-compliant models for public road use" },
              { icon: <Users className="h-6 w-6 text-green-500" />, title: "2–8 Passenger", desc: "Family and group-sized carts available" },
              { icon: <Building2 className="h-6 w-6 text-green-500" />, title: "HOA Approved", desc: "Models built for community and residential use" },
            ].map((card, i) => (
              <Card key={i} className="p-4">
                <CardContent className="p-0">
                  {card.icon}
                  <p className="font-semibold text-sm mt-2 mb-1">{card.title}</p>
                  <p className="text-xs text-muted-foreground">{card.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* ── INVENTORY PREVIEW: H4 ── */}
      <section className="py-14 mx-auto max-w-7xl px-4" aria-labelledby="inventory-heading">
        {/* H4 */}
        <h4
          id="inventory-heading"
          className="text-2xl sm:text-3xl font-bold mb-2"
          data-testid={`text-state-h4-${stateData.slug}`}
        >
          Browse Golf Carts Available Near {stateData.name}
        </h4>
        <p className="text-muted-foreground mb-8">
          Live inventory updated daily. Filter by brand, condition, power type, and more.
        </p>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => <CartCardSkeleton key={i} />)}
          </div>
        ) : carts?.carts && carts.carts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" data-testid={`grid-state-inventory-${stateData.slug}`}>
              {carts.carts.slice(0, 6).map((cart) => (
                <CartCard key={cart._id} cart={cart} slug={slugMap?.idToSlug[cart._id]} />
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/inventory">
                <Button size="lg" data-testid={`button-view-all-${stateData.slug}`}>
                  View Full {stateData.name} Inventory
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <p className="mb-4">Loading inventory...</p>
            <Link href="/inventory">
              <Button>Browse All Inventory</Button>
            </Link>
          </div>
        )}
      </section>

      <Separator />

      {/* ── MAP: H5 ── */}
      <section className="py-14 mx-auto max-w-7xl px-4" aria-labelledby="map-heading">
        {/* H5 */}
        <h5
          id="map-heading"
          className="text-xl sm:text-2xl font-bold mb-2"
          data-testid={`text-state-h5-${stateData.slug}`}
        >
          TIGON USA Golf Carts Serving {stateData.name} Communities
        </h5>
        <p className="text-muted-foreground mb-6">
          We deliver to customers across {stateData.name}. Contact us to discuss delivery options near you.
        </p>
        <div className="rounded-xl overflow-hidden border shadow-md aspect-video w-full max-h-[450px]">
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
      </section>

      <Separator />

      {/* ── CITIES / POPULAR AREAS: H6 ── */}
      <section className="py-14 bg-muted/30" aria-labelledby="cities-heading">
        <div className="mx-auto max-w-7xl px-4">
          {/* H6 */}
          <h6
            id="cities-heading"
            className="text-lg sm:text-xl font-bold mb-2"
            data-testid={`text-state-h6-${stateData.slug}`}
          >
            Top Golf Cart Communities in {stateData.name}
          </h6>
          <p className="text-muted-foreground mb-8">
            TIGON USA proudly serves golf cart buyers across {stateData.name}, including these popular communities:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {stateData.cities.map((city, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-background border rounded-lg px-3 py-2.5"
                data-testid={`badge-city-${stateData.slug}-${i}`}
              >
                <MapPin className="h-3.5 w-3.5 text-green-500 shrink-0" />
                <span className="text-xs font-medium">{city}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REGULATIONS INFO ── */}
      <section className="py-14 mx-auto max-w-7xl px-4" aria-labelledby="regulations-heading">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-5 w-5 text-green-500" />
            <span
              id="regulations-heading"
              className="text-base font-bold uppercase tracking-wide text-green-600 dark:text-green-400"
              data-testid={`text-state-regulations-${stateData.slug}`}
            >
              {stateData.name} Golf Cart Laws &amp; Requirements
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed border-l-4 border-green-500 pl-4">
            {stateData.regulations}
          </p>
          <p className="text-xs text-muted-foreground mt-3">
            * Always verify current regulations with your local municipality or county. Laws may change.
          </p>
        </div>
      </section>

      <Separator />

      {/* ── BRANDS ROW ── */}
      <section className="py-12 mx-auto max-w-7xl px-4" aria-label="Golf cart brands we carry">
        <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-6">
          Brands We Carry in {stateData.name}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { name: "DENAGO", href: "/denago", color: "bg-green-600" },
            { name: "EVOLUTION", href: "/evolution", color: "bg-blue-600" },
            { name: "SWIFT EV", href: "/swift-ev", color: "bg-yellow-600" },
            { name: "TEKO EV", href: "/teko-ev", color: "bg-orange-700" },
            { name: "TARA EV", href: "/tara-ev", color: "bg-purple-700" },
          ].map((brand) => (
            <Link key={brand.name} href={brand.href}>
              <span
                className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-white text-sm font-bold ${brand.color} hover:opacity-90 transition-opacity cursor-pointer`}
                data-testid={`link-brand-${brand.name.toLowerCase().replace(/\s/g, "-")}-${stateData.slug}`}
              >
                <Star className="h-3.5 w-3.5" />
                {brand.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-16 bg-green-600 dark:bg-green-700 text-white" aria-label="Call to action">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-green-200">
            Ready to Ride in {stateData.name}?
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold mb-3">
            Call TIGON USA Today — We Ship Nationwide
          </p>
          <p className="text-white/80 mb-8 max-w-xl mx-auto text-base">
            Speak directly with a golf cart expert. 0% financing available for qualified buyers. New and used inventory updated daily.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={PHONE_TEL}>
              <Button size="lg" className="bg-white text-green-700 hover:bg-white/90 font-bold" data-testid={`button-cta-call-${stateData.slug}`}>
                <Phone className="h-4 w-4 mr-2" />
                Call {PHONE_NUMBER}
              </Button>
            </a>
            <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" data-testid={`button-cta-apply-${stateData.slug}`}>
                Apply for Financing
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </a>
            <Link href="/inventory">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" data-testid={`button-cta-inventory-${stateData.slug}`}>
                View All Inventory
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
