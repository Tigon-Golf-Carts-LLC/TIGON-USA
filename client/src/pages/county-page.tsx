import { useParams, Link } from "wouter";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Phone, MapPin, ChevronRight, Zap, Shield, Users, Star, Truck, Award, CheckCircle, Battery } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CartCard, CartCardSkeleton } from "@/components/cart-card";
import { COUNTY_MAP, STATE_NAMES, SLUG_TO_ABBR, type CountyData } from "@/data/counties";
import { PA_MUN_MAP } from "@/data/pa-municipalities";
import { NJ_MUN_MAP } from "@/data/nj-municipalities";
import { DE_MUN_MAP } from "@/data/de-municipalities";
import { VA_MUN_MAP } from "@/data/va-municipalities";
import { NC_MUN_MAP } from "@/data/nc-municipalities";
import { SC_MUN_MAP } from "@/data/sc-municipalities";
import { GA_MUN_MAP } from "@/data/ga-municipalities";
import { FL_MUN_MAP } from "@/data/fl-municipalities";
import { MD_MUN_MAP } from "@/data/md-municipalities";
import { NY_MUN_MAP } from "@/data/ny-municipalities";
import { RI_MUN_MAP } from "@/data/ri-municipalities";
import { MA_MUN_MAP } from "@/data/ma-municipalities";
import { VT_MUN_MAP } from "@/data/vt-municipalities";
import { ME_MUN_MAP } from "@/data/me-municipalities";
import { CT_MUN_MAP } from "@/data/ct-municipalities";
import { AL_MUN_MAP } from "@/data/al-municipalities";
import { AK_MUN_MAP } from "@/data/ak-municipalities";
import { AZ_MUN_MAP } from "@/data/az-municipalities";
import { AR_MUN_MAP } from "@/data/ar-municipalities";
import { CA_MUN_MAP } from "@/data/ca-municipalities";
import { CO_MUN_MAP } from "@/data/co-municipalities";
import { HI_MUN_MAP } from "@/data/hi-municipalities";
import { ID_MUN_MAP } from "@/data/id-municipalities";
import { IL_MUN_MAP } from "@/data/il-municipalities";
import { PHONE_NUMBER, PHONE_TEL } from "@/lib/constants";
import type { CartsResponse } from "@shared/schema";
import NotFound from "@/pages/not-found";

const APPLY_URL = "https://tigongolfcarts.com/apply-for-financing/";

function getCountyType(c: CountyData): string {
  if (c.s === "LA") return "Parish";
  if (c.s === "AK") return "Borough";
  if (c.s === "PR") return "Municipality";
  if (c.n.toLowerCase().includes("city of") || c.n.toLowerCase().includes(", city")) return "City";
  return "County";
}

function getDisplayName(c: CountyData): string {
  const type = getCountyType(c);
  const name = c.n.replace(/,?\s*(City of|Parish|Borough|County|Municipality)\s*$/i, "").trim();
  if (type === "Municipality" || type === "City") return `${name} ${type}`;
  return `${name} ${type}`;
}

function fmt(n: number): string {
  return n.toLocaleString("en-US");
}

function hashVariant(c: CountyData): number {
  const str = c.n + c.s;
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h % 8;
}

interface CopyVariant {
  badge: string;
  h2: (name: string, state: string) => string;
  intro: (name: string, state: string, pop: string, area: string) => string;
  h3: (name: string, state: string) => string;
  h3body: (name: string, state: string) => string;
  h4: (name: string, state: string) => string;
  h4body: (name: string, state: string) => string;
  h5: (name: string, state: string) => string;
  h5body: (name: string, state: string) => string;
  h6: (name: string, state: string) => string;
  h6body: (name: string, state: string) => string;
  features: (name: string, state: string) => string[];
}

const COPY_VARIANTS: CopyVariant[] = [
  // 0 — Outdoor / Adventure
  {
    badge: "Golf Carts for Every Adventure",
    h2: (n, s) => `Golf Carts Built for ${n}'s Outdoor Lifestyle`,
    intro: (n, s, pop, area) => `${n}, ${s} covers ${area} square miles and is home to ${pop} residents who love the outdoors. TIGON USA brings the best selection of new and used golf carts directly to ${n} — perfect for trails, parks, neighborhoods, and off-road fun. Explore our inventory and call us today.`,
    h3: (n, s) => `Explore ${n}'s Terrain in a TIGON Golf Cart`,
    h3body: (n, s) => `From rugged utility to smooth neighborhood cruising, TIGON USA has a golf cart to match every landscape in ${n}, ${s}. Whether you're navigating wooded paths or paved community roads, our lineup includes lifted models, all-terrain tires, and powerful electric drives that handle it all.`,
    h4: (n, s) => `New & Used Golf Carts Available Near ${n}`,
    h4body: (n, s) => `TIGON USA carries a wide selection of new and certified pre-owned golf carts for ${n} residents. Every vehicle is inspected, serviced, and priced fairly — with 0% financing available on qualifying models. Browse our current inventory and find the perfect cart for your lifestyle.`,
    h5: (n, s) => `0% Financing for ${n} County Golf Cart Buyers`,
    h5body: (n, s) => `Qualified ${n} buyers can take advantage of TIGON USA's 0% APR financing program — no interest for up to 36 months. Drive home the golf cart you want today without the financial stress. Apply online in minutes or call our team to get started.`,
    h6: (n, s) => `Call TIGON USA — Serving ${n}, ${s} and Beyond`,
    h6body: (n, s) => `TIGON USA's experienced team is ready to help ${n} residents find the right golf cart. Whether you're buying your first cart or upgrading to a premium model, we make the process easy. Call ${PHONE_NUMBER} or browse our full inventory online.`,
    features: (n, s) => [`Golf carts for every terrain in ${n}`, "Lifted and all-terrain models available", "Electric and gas-powered options", "0% financing for qualified buyers"],
  },
  // 1 — Community / Neighborhood
  {
    badge: "Neighborhood Electric Vehicles",
    h2: (n, s) => `Serving ${n} Neighborhoods with Premium Golf Carts`,
    intro: (n, s, pop, area) => `${n}, ${s} is a vibrant community of ${pop} residents spread across ${area} square miles. TIGON USA is proud to serve ${n} with a full lineup of street-legal and neighborhood electric vehicles — ideal for gated communities, HOAs, retirement villages, and campus transportation.`,
    h3: (n, s) => `Street-Legal Golf Carts for ${n}'s Roads`,
    h3body: (n, s) => `Many ${n} neighborhoods and communities allow street-legal Neighborhood Electric Vehicles (NEVs) on local roads. TIGON USA carries DOT-certified NEVs that meet all requirements — equipped with seat belts, lights, mirrors, and safety equipment for legal road use in ${n}, ${s}.`,
    h4: (n, s) => `HOA & Gated Community Golf Carts in ${n}`,
    h4body: (n, s) => `From private communities to retirement villages, ${n} residents trust TIGON USA for reliable, comfortable golf carts. Our community-friendly models feature quiet electric motors, smooth rides, and stylish designs that complement any neighborhood. Ask about multi-cart fleet pricing for HOAs.`,
    h5: (n, s) => `Easy Financing for ${n} Golf Cart Buyers`,
    h5body: (n, s) => `Owning a golf cart in ${n} is more affordable than ever with TIGON USA's 0% APR financing. Pay no interest for up to 36 months and choose from dozens of new and used golf carts that fit your budget and lifestyle in ${n}, ${s}.`,
    h6: (n, s) => `TIGON USA — ${n}'s Trusted Golf Cart Dealer`,
    h6body: (n, s) => `TIGON USA has built a reputation as a trusted golf cart source for communities like ${n}, ${s}. Our knowledgeable staff will help you choose the right vehicle, arrange delivery, and answer any questions. Reach us at ${PHONE_NUMBER} — we're here for you.`,
    features: (n, s) => [`DOT-certified NEVs for ${n} roads`, "Quiet electric motors for community use", "Gated community & HOA-friendly models", "Fleet pricing for multiple carts"],
  },
  // 2 — Electric / Clean Energy
  {
    badge: "Zero-Emission Electric Golf Carts",
    h2: (n, s) => `Clean Electric Golf Carts for ${n}, ${s}`,
    intro: (n, s, pop, area) => `${n}, ${s} — with ${pop} residents across ${area} square miles — is embracing clean transportation. TIGON USA delivers zero-emission electric golf carts that reduce noise, cut fuel costs, and help keep ${n}'s air clean. Explore our full electric lineup today.`,
    h3: (n, s) => `Why ${n} Residents Choose Electric Golf Carts`,
    h3body: (n, s) => `Electric golf carts are the smart choice for ${n}, ${s}. With zero tailpipe emissions, virtually silent operation, and drastically lower running costs than gas models, EV golf carts are ideal for residential use, errands, and recreational riding throughout ${n}.`,
    h4: (n, s) => `Lithium & Lead-Acid Battery Options for ${n} Buyers`,
    h4body: (n, s) => `TIGON USA offers both lithium-ion and lead-acid battery systems for ${n} golf cart buyers. Lithium batteries provide longer range, faster charging, and longer lifespan — perfect for heavy daily use in ${n}. Lead-acid options offer a lower upfront cost while still delivering reliable electric performance.`,
    h5: (n, s) => `Finance Your Electric Golf Cart in ${n} at 0%`,
    h5body: (n, s) => `Going electric in ${n} has never been more affordable. TIGON USA's 0% APR financing means you can drive home a brand-new electric golf cart today and pay nothing in interest for up to 36 months. Apply online or call ${PHONE_NUMBER} to get pre-qualified.`,
    h6: (n, s) => `Browse Electric Golf Carts Serving ${n}, ${s}`,
    h6body: (n, s) => `TIGON USA's electric inventory is updated daily with the latest models from top EV golf cart brands. Whether you're in the heart of ${n} or the surrounding areas, we can arrange delivery and setup. Browse online or call our team at ${PHONE_NUMBER} to learn more.`,
    features: (n, s) => [`Zero-emission electric models for ${n}`, "Lithium-ion and lead-acid battery options", "Low running costs vs. gas carts", "Quiet operation for neighborhoods"],
  },
  // 3 — Luxury / Premium
  {
    badge: "Premium & Luxury Golf Carts",
    h2: (n, s) => `Premium Golf Carts Delivered to ${n}, ${s}`,
    intro: (n, s, pop, area) => `${n}, ${s} is home to ${pop} residents who appreciate quality. TIGON USA stocks luxury golf carts with premium interiors, custom paint, lifted suspensions, and advanced tech features — built for those who want the best. Serving ${n} and surrounding ${s} communities.`,
    h3: (n, s) => `Luxury Features Available for ${n} Golf Cart Buyers`,
    h3body: (n, s) => `TIGON USA's premium selection for ${n} buyers includes custom leather seating, digital dashboards, LED light packages, lifted suspensions, and high-performance motors. If you want a golf cart that turns heads in ${n}, ${s}, we have the builds you're looking for.`,
    h4: (n, s) => `Custom Builds & Upgrades for ${n} Residents`,
    h4body: (n, s) => `Already own a golf cart in ${n} and want to upgrade? TIGON USA offers a wide range of customization options — from lift kits and custom wheels to stereo systems and LED packages. Talk to our team about building your ideal golf cart for ${n}'s roads and trails.`,
    h5: (n, s) => `Financing Premium Golf Carts in ${n} — 0% APR`,
    h5body: (n, s) => `Your dream golf cart in ${n} is within reach. TIGON USA's 0% financing program makes it easy to get into a premium model without a large upfront investment. Spread your payments over 36 months with zero interest — apply today and drive home in style.`,
    h6: (n, s) => `TIGON USA — Premium Golf Cart Sales for ${n}`,
    h6body: (n, s) => `For ${n} residents seeking a premium golf cart experience, TIGON USA is your destination. Our team is ready to help you find the perfect luxury build, arrange financing, and get your new cart delivered to ${n}, ${s}. Call ${PHONE_NUMBER} to get started.`,
    features: (n, s) => [`Luxury builds available for ${n} buyers`, "Custom interiors, lift kits & LED packages", "Premium brands in stock", "0% financing on luxury models"],
  },
  // 4 — Value / Affordability
  {
    badge: "Affordable Golf Carts — Best Value",
    h2: (n, s) => `Affordable Golf Carts for ${n}, ${s} Residents`,
    intro: (n, s, pop, area) => `${n}, ${s} is a community of ${pop} people who know the value of a dollar. TIGON USA offers the best selection of affordable new and used golf carts in the region — backed by 0% financing, transparent pricing, and no-pressure sales. Serving all of ${n} and surrounding areas.`,
    h3: (n, s) => `Used Golf Carts at Unbeatable Prices Near ${n}`,
    h3body: (n, s) => `Looking for a deal in ${n}, ${s}? TIGON USA's used golf cart inventory is stocked with reliable, inspected pre-owned carts at prices that fit any budget. Each used cart is serviced and ready to ride — a smart buy for ${n} residents who want more for less.`,
    h4: (n, s) => `New Golf Carts With 0% Financing in ${n}`,
    h4body: (n, s) => `Even brand-new golf carts in ${n} are affordable with TIGON USA's 0% APR offer. Choose from dozens of new models, lock in your price, and pay zero interest for up to 36 months. It's the easiest way to get a new cart in ${n}, ${s} without overpaying.`,
    h5: (n, s) => `Price Match Guarantee for ${n} Golf Cart Buyers`,
    h5body: (n, s) => `TIGON USA is committed to offering the best prices for ${n} residents. If you find a lower price on a comparable golf cart elsewhere, call us — we'll work to match or beat it. Honest pricing and transparent deals are how we earn trust in ${n}, ${s}.`,
    h6: (n, s) => `Call TIGON USA for Golf Cart Deals in ${n}`,
    h6body: (n, s) => `The best deal on a golf cart in ${n}, ${s} starts with a phone call to TIGON USA. Our team will walk you through every available option — new, used, gas, electric — and find the right fit for your budget. Call ${PHONE_NUMBER} today and let's find your cart.`,
    features: (n, s) => [`Affordable new & used options for ${n}`, "Transparent no-pressure pricing", "0% APR financing available", "Wide inventory to fit any budget"],
  },
  // 5 — Farm / Ranch / Utility
  {
    badge: "Utility & Work Golf Carts",
    h2: (n, s) => `Farm, Ranch & Utility Golf Carts for ${n}, ${s}`,
    intro: (n, s, pop, area) => `${n}, ${s} spans ${area} square miles of farms, ranches, and working land. TIGON USA supplies ${n}'s agricultural community with heavy-duty utility golf carts and side-by-sides — built to haul, tow, and tackle tough terrain day after day. Call us to find your work cart.`,
    h3: (n, s) => `Heavy-Duty Utility Golf Carts for ${n} Farms`,
    h3body: (n, s) => `TIGON USA's utility lineup for ${n} includes cargo beds, high-clearance suspensions, powerful motors, and towing capacity designed for farm and ranch work. Whether you're moving feed, tools, or personnel across your ${n} property, we have the right workhorse cart.`,
    h4: (n, s) => `Gas & Electric Work Carts Available in ${n}`,
    h4body: (n, s) => `For ${n} landowners who need maximum flexibility, TIGON USA carries both gas and electric utility carts. Gas models offer unlimited range and easy fueling in remote ${n} areas. Electric models deliver silent, low-maintenance power perfect for indoor facilities and sensitive livestock areas.`,
    h5: (n, s) => `Fleet Pricing for ${n} Agricultural Operations`,
    h5body: (n, s) => `Running multiple carts on your ${n} operation? TIGON USA offers competitive fleet pricing for farms, ranches, commercial properties, and industrial facilities in ${n}, ${s}. Contact our team to discuss volume discounts and 0% financing options for multi-unit purchases.`,
    h6: (n, s) => `TIGON USA — Serving ${n}'s Working Community`,
    h6body: (n, s) => `From the fields of ${n} to its commercial zones, TIGON USA understands what working Southerners and heartland residents need in a utility vehicle. Call ${PHONE_NUMBER} to speak with our team about the best work cart options for your ${n}, ${s} property.`,
    features: (n, s) => [`Utility carts for ${n} farms & ranches`, "High cargo capacity & towing options", "Gas and electric work models", "Fleet pricing for ${n} operations"],
  },
  // 6 — Urban / Street Legal
  {
    badge: "Street Legal NEVs — Road Ready",
    h2: (n, s) => `Street Legal Golf Carts for ${n}, ${s} Roads`,
    intro: (n, s, pop, area) => `${n}, ${s} — home to ${pop} residents — is embracing street-legal Neighborhood Electric Vehicles as a smart, low-cost transportation alternative. TIGON USA offers DOT-certified, road-legal golf carts ideal for short commutes, errands, and recreation throughout ${n}.`,
    h3: (n, s) => `DOT-Certified NEVs Legal on ${n} Roads`,
    h3body: (n, s) => `Street-legal NEVs from TIGON USA meet all federal safety requirements — complete with seat belts, headlights, tail lights, turn signals, and mirrors. In many areas of ${n}, ${s}, these vehicles are permitted on roads posted up to 35 mph, making them ideal for local transportation.`,
    h4: (n, s) => `Save on Gas with a Golf Cart in ${n}`,
    h4body: (n, s) => `${n} residents are cutting fuel costs by switching short trips to golf carts. With gas prices fluctuating, an electric golf cart in ${n} can save thousands of dollars annually on transportation costs. TIGON USA's electric NEVs charge overnight for just cents per mile.`,
    h5: (n, s) => `Apply for 0% Financing in ${n} — Instant Decision`,
    h5body: (n, s) => `Getting into a street-legal golf cart in ${n} is easy with TIGON USA's fast financing. Apply online or by phone, get a decision in minutes, and drive home your new NEV for $0 down and 0% interest for up to 36 months. Now serving ${n}, ${s} and surrounding areas.`,
    h6: (n, s) => `TIGON USA — Your ${n} Street Legal Golf Cart Source`,
    h6body: (n, s) => `For street-legal, road-ready golf carts serving ${n}, ${s}, TIGON USA has the widest selection and most knowledgeable staff. Our team will help you find an NEV that fits your budget and lifestyle in ${n}. Call ${PHONE_NUMBER} or browse our full inventory online today.`,
    features: (n, s) => [`Street-legal NEVs for ${n} roads`, "DOT-certified with all safety equipment", "Save on fuel vs. traditional vehicles", "0% financing — apply online now"],
  },
  // 7 — Resort / Retirement / Tourism
  {
    badge: "Golf Carts for Resort & Recreation",
    h2: (n, s) => `Golf Cart Sales & Service Serving ${n}, ${s}`,
    intro: (n, s, pop, area) => `${n}, ${s} attracts visitors and residents alike to its ${area}-square-mile landscape — and golf carts are the perfect way to enjoy it all. TIGON USA sells new and used golf carts to resorts, retirement communities, vacation properties, and year-round residents throughout ${n}.`,
    h3: (n, s) => `Golf Carts for ${n}'s Resort & Vacation Community`,
    h3body: (n, s) => `Whether you're running a resort, managing a vacation rental, or living the retirement lifestyle in ${n}, ${s}, a TIGON USA golf cart adds convenience and fun to every day. Our resort-ready models feature comfortable seating, smooth rides, and easy maintenance — exactly what ${n} property owners need.`,
    h4: (n, s) => `Retirement & Active Adult Golf Carts for ${n}`,
    h4body: (n, s) => `${n}'s active adult communities and retirement villages are a perfect fit for TIGON USA golf carts. Smooth, quiet, and easy to operate, our electric models are favored by retirees throughout ${n}, ${s} for errands, social calls, and recreation. Choose from dozens of models with comfort upgrades.`,
    h5: (n, s) => `Buy or Finance a Golf Cart in ${n} at 0% APR`,
    h5body: (n, s) => `Owning a golf cart in ${n}, ${s} is more affordable than ever. TIGON USA's 0% APR financing means no interest for up to 36 months on qualifying models. Whether you're buying one cart for personal use or several for a resort operation, our financing team will find the right plan.`,
    h6: (n, s) => `TIGON USA — Proud to Serve ${n}, ${s}`,
    h6body: (n, s) => `TIGON USA is proud to serve the golf cart needs of ${n}, ${s} — from first-time buyers to seasoned enthusiasts. Our team is easy to reach, our prices are transparent, and our inventory is always fresh. Call ${PHONE_NUMBER} or apply for financing at tigongolfcarts.com/apply.`,
    features: (n, s) => [`Resort & vacation property golf carts`, `Retirement community favorites in ${n}`, "Comfortable, quiet electric models", "0% financing on select models"],
  },
];

export default function CountyPage() {
  const { state: stateParam, county: countyParam } = useParams<{ state: string; county: string }>();
  const stateAbbr = (SLUG_TO_ABBR[stateParam ?? ""] ?? "").toLowerCase();
  const county = COUNTY_MAP[stateAbbr]?.[countyParam ?? ""];

  const { data: carts, isLoading } = useQuery<CartsResponse>({
    queryKey: ["/api/carts?pageNumber=0&pageSize=8"],
    enabled: !!county,
  });

  const { data: slugMap } = useQuery<{ slugToId: Record<string, string>; idToSlug: Record<string, string> }>({
    queryKey: ["/api/slug-map"],
    enabled: !!county,
  });

  useEffect(() => {
    if (!county) return;
    const displayName = getDisplayName(county);
    const stateName = STATE_NAMES[county.s] ?? county.s;
    document.title = `Golf Carts in ${displayName}, ${stateName} | TIGON USA`;
    const desc = `Buy new and used golf carts in ${displayName}, ${stateName}. TIGON USA offers 0% financing, top brands, and fast delivery. Call 1-844-844-6638 today.`;
    [
      ["meta[name='description']", "content", desc],
      ["meta[property='og:title']", "content", `Golf Carts in ${displayName}, ${stateName} | TIGON USA`],
      ["meta[property='og:description']", "content", desc],
    ].forEach(([sel, attr, val]) => {
      let el = document.querySelector(sel as string);
      if (!el) { el = document.createElement("meta"); document.head.appendChild(el); }
      el.setAttribute(attr as string, val as string);
    });
  }, [county]);

  if (!county) return <NotFound />;

  const stateName = STATE_NAMES[county.s] ?? county.s;
  const displayName = getDisplayName(county);
  const variant = COPY_VARIANTS[hashVariant(county)];
  const popStr = fmt(county.p);
  const areaStr = fmt(county.a);
  const cartList = carts?.carts ?? [];
  const mapQuery = encodeURIComponent(`${displayName}, ${stateName}`);

  return (
    <div className="min-h-screen bg-background">

      {/* Breadcrumb */}
      <nav className="border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <Link href="/location" className="hover:text-foreground transition-colors">Locations</Link>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <Link href={`/${stateParam}`} className="hover:text-foreground transition-colors">{stateName}</Link>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <span className="text-foreground font-medium">{displayName}</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-primary py-14 px-4 text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
            <div className="flex-1">
              <Badge className="mb-4 bg-white/20 text-white border-white/30 text-xs px-3 py-1">
                <MapPin className="h-3 w-3 mr-1 inline" />
                {variant.badge}
              </Badge>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3" data-testid="text-county-h1">
                Golf Carts in {displayName}, {stateName}
              </h1>
              <p className="text-lg text-white/80 mb-2 font-semibold">{variant.h2(displayName, stateName)}</p>
              <p className="text-white/70 max-w-xl mb-6 text-sm leading-relaxed">
                {variant.intro(displayName, stateName, popStr, areaStr)}
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={PHONE_TEL} data-testid="button-hero-call">
                  <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 font-bold">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now — {PHONE_NUMBER}
                  </Button>
                </a>
                <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" data-testid="button-hero-apply">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    Apply Now — 0% Financing
                  </Button>
                </a>
                <a href="#municipalities" data-testid="button-hero-towns">
                  <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-white/10">
                    <MapPin className="h-4 w-4 mr-2" />
                    View Towns ↓
                  </Button>
                </a>
              </div>
            </div>
            <div className="w-full lg:w-80 shrink-0 rounded-xl overflow-hidden border-2 border-white/20 shadow-2xl">
              <iframe
                title={`Map of ${displayName}, ${stateName}`}
                src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=9&ie=UTF8&iwloc=B&output=embed`}
                className="w-full h-56 lg:h-64"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* County stats strip */}
      <section className="bg-muted/30 border-b py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { icon: Users, label: "Population", value: popStr },
              { icon: MapPin, label: "Area", value: `${areaStr} sq mi` },
              { icon: Zap, label: "Electric Models", value: "50+" },
              { icon: Battery, label: "0% APR Financing", value: "Available" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <item.icon className="h-4 w-4 text-primary" />
                </div>
                <div className="text-xs text-muted-foreground">{item.label}</div>
                <div className="font-bold text-sm">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H3 Content Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-primary" data-testid="text-county-h2">
                {variant.h3(displayName, stateName)}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{variant.h3body(displayName, stateName)}</p>
              <ul className="space-y-2">
                {variant.features(displayName, stateName).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-5">
              <div className="rounded-xl border bg-card p-5">
                <h3 className="font-bold text-base mb-2 flex items-center gap-2">
                  <Truck className="h-4 w-4 text-primary" />
                  {variant.h4(displayName, stateName)}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{variant.h4body(displayName, stateName)}</p>
              </div>
              <div className="rounded-xl border bg-card p-5">
                <h4 className="font-bold text-base mb-2 flex items-center gap-2">
                  <Award className="h-4 w-4 text-primary" />
                  {variant.h5(displayName, stateName)}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{variant.h5body(displayName, stateName)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Inventory */}
      <section className="py-10 px-4 bg-muted/20 border-t border-b" data-testid="section-inventory">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold">Golf Carts Available Near {displayName}</h2>
              <p className="text-muted-foreground text-sm mt-1">Live inventory — updated daily from our dealerships</p>
            </div>
            <Link href="/inventory">
              <Button variant="outline" size="sm">
                View All Inventory <ChevronRight className="h-3 w-3 ml-1" />
              </Button>
            </Link>
          </div>
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => <CartCardSkeleton key={i} />)}
            </div>
          ) : cartList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {cartList.slice(0, 8).map((cart) => (
                <CartCard
                  key={cart._id}
                  cart={cart}
                  slug={slugMap?.idToSlug?.[cart._id]}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p className="mb-4">Inventory loading — call us for current availability.</p>
              <a href={PHONE_TEL}>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Phone className="h-4 w-4 mr-2" /> Call {PHONE_NUMBER}
                </Button>
              </a>
            </div>
          )}
        </div>
      </section>


      {/* H5 / H6 Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-xl border bg-card p-6">
            <h5 className="font-bold text-lg mb-3 text-primary">{variant.h6(displayName, stateName)}</h5>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{variant.h6body(displayName, stateName)}</p>
            <div className="flex flex-wrap gap-3">
              <a href={PHONE_TEL}>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Phone className="h-3.5 w-3.5 mr-1.5" /> Call Now
                </Button>
              </a>
              <Link href="/inventory">
                <Button size="sm" variant="outline">Browse Inventory</Button>
              </Link>
            </div>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <h6 className="font-bold text-lg mb-3">Why {displayName} Residents Choose TIGON USA</h6>
            <ul className="space-y-2.5">
              {[
                `Largest golf cart selection serving ${stateName}`,
                "New & certified pre-owned inventory",
                "0% APR financing — apply in minutes",
                "Top brands: DENAGO, Evolution, ICON & more",
                "Call Now: " + PHONE_NUMBER,
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm">
                  <Star className="h-4 w-4 text-yellow-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Towns / Municipalities Section — primary navigation, do-follow links to each town */}
      {(() => {
        const STATE_MUN_MAPS: Record<string, Record<string, Record<string, { name: string; slug: string; countySlug: string }>>> = {
          pennsylvania: PA_MUN_MAP,
          "new-jersey": NJ_MUN_MAP,
          delaware: DE_MUN_MAP,
          virginia: VA_MUN_MAP,
          "north-carolina": NC_MUN_MAP,
          "south-carolina": SC_MUN_MAP,
          georgia: GA_MUN_MAP,
          florida: FL_MUN_MAP,
          maryland: MD_MUN_MAP,
          "new-york": NY_MUN_MAP,
          "rhode-island": RI_MUN_MAP,
          massachusetts: MA_MUN_MAP,
          vermont: VT_MUN_MAP,
          maine: ME_MUN_MAP,
          connecticut: CT_MUN_MAP,
          alabama: AL_MUN_MAP,
          alaska: AK_MUN_MAP,
          arizona: AZ_MUN_MAP,
          arkansas: AR_MUN_MAP,
          california: CA_MUN_MAP,
          colorado: CO_MUN_MAP,
          hawaii: HI_MUN_MAP,
          idaho: ID_MUN_MAP,
          illinois: IL_MUN_MAP,
        };
        const munMap = STATE_MUN_MAPS[stateParam ?? ""];
        const countyMuns = munMap?.[countyParam ?? ""];
        if (!countyMuns) return null;
        const muns = Object.values(countyMuns).sort((a, b) => a.name.localeCompare(b.name));
        return (
          <section className="py-16 px-4 border-t" id="municipalities">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="block w-1 h-6 rounded bg-primary" />
                    <span className="text-xs font-semibold uppercase tracking-widest text-primary">Towns &amp; Municipalities</span>
                  </div>
                  <h2 className="text-2xl font-bold">Towns &amp; Cities in {displayName}</h2>
                  <p className="text-muted-foreground mt-1.5 text-sm max-w-2xl">
                    TIGON USA serves all {muns.length} incorporated towns and cities in {displayName}. Click any town to see golf cart inventory, pricing, and dealer information for that area.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary font-semibold text-sm px-4 py-2 rounded-full shrink-0">
                  <MapPin className="h-4 w-4" />
                  {muns.length} Towns
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
                {muns.map((m) => (
                  <a
                    key={m.slug}
                    href={`/${stateParam}/${m.countySlug}/${m.slug}`}
                    rel="follow"
                    data-testid={`link-municipality-${m.slug}`}
                    className="group flex items-center gap-1.5 rounded-lg border bg-card px-3 py-2.5 text-sm font-medium transition-all hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-sm"
                  >
                    <MapPin className="h-3 w-3 shrink-0 text-primary group-hover:text-primary-foreground transition-colors" />
                    <span className="truncate">{m.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* All Counties in This State — cross-navigation */}
      {(() => {
        const allCounties = Object.values(COUNTY_MAP[stateAbbr] ?? {}).sort((a, b) => a.n.localeCompare(b.n));
        if (allCounties.length === 0) return null;
        const countyLabel = (n: string) =>
          n.endsWith(", City of") ? n.replace(", City of", " City")
          : n.endsWith(", City") ? n.replace(", City", " City")
          : n;
        const suffix =
          county.s === "LA" ? "Parish"
          : county.s === "AK" ? "Borough"
          : county.s === "PR" ? "Municipality"
          : "County";
        return (
          <section className="py-14 px-4 border-t bg-muted/30" id="counties">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="block w-1 h-6 rounded bg-primary" />
                    <span className="text-xs font-semibold uppercase tracking-widest text-primary">All {suffix}s in {stateName}</span>
                  </div>
                  <h2 className="text-2xl font-bold">Browse Other {suffix}s in {stateName}</h2>
                  <p className="text-muted-foreground mt-1 text-sm">
                    Select any {suffix.toLowerCase()} to see new and used golf cart inventory near you.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary font-semibold text-sm px-4 py-2 rounded-full shrink-0">
                  <MapPin className="h-4 w-4" />
                  {allCounties.length} {suffix}s
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
                {allCounties.map((c) => {
                  const isCurrent = c.sl === countyParam;
                  return (
                    <a
                      key={c.sl}
                      href={`/${stateParam}/${c.sl}`}
                      rel="follow"
                      data-testid={`link-county-${c.sl}`}
                      className={`group flex items-center gap-1.5 rounded-lg border px-3 py-2.5 text-sm font-medium transition-all hover:shadow-sm ${
                        isCurrent
                          ? "bg-primary text-primary-foreground border-primary shadow-sm"
                          : "bg-card hover:bg-primary hover:text-primary-foreground hover:border-primary"
                      }`}
                    >
                      <MapPin className={`h-3 w-3 shrink-0 transition-colors ${isCurrent ? "text-primary-foreground" : "text-primary group-hover:text-primary-foreground"}`} />
                      <span className="truncate">{countyLabel(c.n)}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })()}

      {/* Final CTA */}
      <section className="py-14 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="h-10 w-10 mx-auto mb-4 text-primary-foreground/60" />
          <h2 className="text-3xl font-bold mb-3">Ready to Buy a Golf Cart in {displayName}?</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto text-lg">
            Call TIGON USA now — we have new and used golf carts ready for {displayName}, {stateName} with 0% financing available.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href={PHONE_TEL} data-testid="button-cta-call">
              <Button size="lg" className="bg-white hover:bg-gray-100 text-gray-900 font-bold">
                <Phone className="h-5 w-5 mr-2" />
                Call Now — {PHONE_NUMBER}
              </Button>
            </a>
            <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" data-testid="button-cta-apply">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Apply Now — 0% Financing
              </Button>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
