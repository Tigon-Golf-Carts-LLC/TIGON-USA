import { STATE_META, VALID_STATE_SLUGS, slugToDisplayName, escapeHtml } from "./seo-data";

export interface PageMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogUrl?: string;
  jsonLd: string;
  bodyHtml: string;
}

type CartLookup = (slug: string) => { make: string; model: string; year: string; condition: string; color?: string; price?: string } | null;

const BASE_URL = "https://tigongolfcarts.com";
const PHONE = "+18448446638";
const PHONE_DISPLAY = "1-844-844-6638";
const APPLY_URL = "https://tigongolfcarts.com/financing";

// ── JSON-LD generators ──────────────────────────────────────────────────────

function orgSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "TIGON USA",
    "url": BASE_URL,
    "telephone": PHONE,
    "logo": `${BASE_URL}/tigon-logo.png`,
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": PHONE,
      "contactType": "sales",
      "areaServed": "US",
      "availableLanguage": "English"
    }
  };
}

function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": BASE_URL,
    "name": "TIGON USA Golf Carts",
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${BASE_URL}/inventory?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };
}

function localBizBase(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    "name": name,
    "description": description,
    "url": url,
    "telephone": PHONE,
    "priceRange": "$$",
    "currenciesAccepted": "USD",
    "paymentAccepted": "Cash, Credit Card, Financing",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Golf Carts for Sale",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "New Golf Carts", "category": "Golf Carts" } },
        { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Used Golf Carts", "category": "Golf Carts" } },
        { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Electric Golf Carts", "category": "Golf Carts" } },
        { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Street-Legal Golf Carts", "category": "Golf Carts" } }
      ]
    }
  };
}

// ── Pre-rendered body HTML generator ───────────────────────────────────────
// Styled to roughly match the brand theme so the flash before React mounts looks intentional.

function wrapBody(inner: string): string {
  return `<div id="tigon-ssr" style="font-family:system-ui,-apple-system,sans-serif;background:#0d0d0f;color:#ffffff;padding:40px 24px;min-height:100vh">${inner}</div>`;
}

function h1Tag(text: string): string {
  return `<h1 style="color:#ae1832;font-size:2rem;font-weight:800;line-height:1.2;margin:0 0 16px">${escapeHtml(text)}</h1>`;
}

function pTag(text: string): string {
  return `<p style="color:#cccccc;font-size:1rem;line-height:1.6;max-width:720px;margin:0 0 16px">${escapeHtml(text)}</p>`;
}

function ctaRow(): string {
  return `<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px">
    <a href="tel:${PHONE}" style="background:#ae1832;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:700;font-size:0.95rem">Call Now — ${PHONE_DISPLAY}</a>
    <a href="${APPLY_URL}" style="background:transparent;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:700;font-size:0.95rem;border:2px solid #ae1832">Apply Now — 0% Financing</a>
  </div>`;
}

function featureList(items: string[]): string {
  const lis = items.map(i => `<li style="margin:4px 0;color:#cccccc">${escapeHtml(i)}</li>`).join("");
  return `<ul style="padding-left:20px;margin:12px 0">${lis}</ul>`;
}

// ── Main generator ──────────────────────────────────────────────────────────

export function generateMeta(pathname: string, lookupCart: CartLookup): PageMeta {
  const segments = pathname.replace(/^\//, "").replace(/\/$/, "").split("/").filter(Boolean);
  const [seg0, seg1, seg2] = segments;
  const canonicalUrl = `${BASE_URL}${pathname}`;

  // ─── Home ────────────────────────────────────────────────────────────────

  if (!seg0 || seg0 === "") {
    const title = "TIGON USA | Active Dealership Golf Cart Inventory Resource";
    const desc = "TIGON USA — Premier golf cart dealership with 800+ new and used golf carts in inventory. Shop street-legal electric and gas golf carts from Denago, Evolution, Swift EV & more. Call 1-844-844-6638.";
    const jsonLd = JSON.stringify([
      { ...orgSchema() },
      { ...websiteSchema() }
    ]);
    const bodyHtml = wrapBody(
      h1Tag("TIGON USA — Golf Cart Dealership") +
      pTag(desc) +
      featureList([
        "800+ New & Used Golf Carts in Stock",
        "Electric, Gas & Street-Legal Models",
        "Top Brands: Denago, Evolution, Swift EV, Teko EV & More",
        "0% APR Financing Available",
        "14 Dealership Locations Across the Eastern US",
        "Call Us: " + PHONE_DISPLAY
      ]) +
      ctaRow()
    );
    return { title, description: desc, ogTitle: title, ogDescription: "Browse 800+ new & used golf carts from TIGON USA. Electric, gas, and street-legal models. 0% financing available. Shop online or call 1-844-844-6638.", jsonLd, bodyHtml };
  }

  // ─── Inventory — all ─────────────────────────────────────────────────────

  if (seg0 === "inventory" && !seg1) {
    const title = "Golf Cart Inventory | TIGON USA — New & Used Golf Carts";
    const desc = "Browse the full TIGON USA golf cart inventory. New and used golf carts from top brands — electric, gas, street-legal, and lifted models. Filter by make, model, color, and location. 0% financing available.";
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "TIGON USA Golf Cart Inventory",
      "description": desc,
      "url": canonicalUrl,
      "numberOfItems": 500,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "New Golf Carts for Sale", "url": `${BASE_URL}/inventory/new` },
        { "@type": "ListItem", "position": 2, "name": "Used Golf Carts for Sale", "url": `${BASE_URL}/inventory/used` }
      ]
    });
    const bodyHtml = wrapBody(
      h1Tag("Golf Cart Inventory — New & Used Golf Carts") +
      pTag(desc) +
      featureList(["New Golf Carts", "Used Golf Carts", "Electric Models", "Gas Models", "Street-Legal Golf Carts", "Lifted Golf Carts", "0% Financing Available"]) +
      ctaRow()
    );
    return { title, description: desc, ogTitle: "Golf Cart Inventory | TIGON USA", ogDescription: "Shop 800+ new & used golf carts from TIGON USA. Electric, gas & street-legal models. 0% financing.", jsonLd, bodyHtml };
  }

  // ─── Inventory — new ─────────────────────────────────────────────────────

  if (seg0 === "inventory" && seg1 === "new") {
    const title = "New Golf Carts for Sale | TIGON USA Dealership";
    const desc = "Browse new golf carts for sale at TIGON USA. Electric, gas, and street-legal new golf carts from Denago, Evolution, Swift EV, Teko EV & more. 0% financing available on all new models.";
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "New Golf Carts for Sale — TIGON USA",
      "description": desc,
      "url": canonicalUrl,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "New Denago Golf Carts" },
        { "@type": "ListItem", "position": 2, "name": "New Evolution Golf Carts" },
        { "@type": "ListItem", "position": 3, "name": "New Swift EV Golf Carts" },
        { "@type": "ListItem", "position": 4, "name": "New Teko EV Golf Carts" }
      ]
    });
    const bodyHtml = wrapBody(
      h1Tag("New Golf Carts for Sale") +
      pTag(desc) +
      featureList(["Brand New Golf Carts", "Electric Street-Legal Models", "Gas Golf Carts", "Lifted Carts", "0% APR Financing on All New Models", "Top Brands: Denago, Evolution, Swift EV, Teko EV"]) +
      ctaRow()
    );
    return { title, description: desc, ogTitle: "New Golf Carts for Sale | TIGON USA", ogDescription: "Shop new golf carts from TIGON USA. Electric, street-legal & gas models from top brands. 0% financing. Call 1-844-844-6638.", jsonLd, bodyHtml };
  }

  // ─── Inventory — used ────────────────────────────────────────────────────

  if (seg0 === "inventory" && seg1 === "used") {
    const title = "Used Golf Carts for Sale | TIGON USA Dealership";
    const desc = "Shop used golf carts for sale at TIGON USA. Pre-owned electric, gas, and street-legal golf carts in great condition. Competitively priced with 0% financing available.";
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Used Golf Carts for Sale — TIGON USA",
      "description": desc,
      "url": canonicalUrl
    });
    const bodyHtml = wrapBody(
      h1Tag("Used Golf Carts for Sale") +
      pTag(desc) +
      featureList(["Pre-Owned Golf Carts", "Used Electric Golf Carts", "Used Gas Golf Carts", "Competitively Priced", "0% Financing Available", "Inspected & Ready to Drive"]) +
      ctaRow()
    );
    return { title, description: desc, ogTitle: "Used Golf Carts for Sale | TIGON USA", ogDescription: "Shop used golf carts at TIGON USA. Pre-owned electric & gas models in great condition. 0% financing. Call 1-844-844-6638.", jsonLd, bodyHtml };
  }

  // ─── Product / cart detail ────────────────────────────────────────────────

  if (seg0 === "golfcart" && seg1) {
    const cart = lookupCart(seg1);
    if (cart) {
      const label = `${cart.year} ${cart.make} ${cart.model}`.trim();
      const cond = cart.condition === "Used" ? "Used" : "New";
      const colorNote = cart.color ? ` in ${cart.color}` : "";
      const title = `${label} Golf Cart for Sale | TIGON USA`;
      const desc = `${cond} ${label}${colorNote} golf cart for sale at TIGON USA. View photos, specs, pricing, and financing options. Call ${PHONE_DISPLAY} or apply for 0% financing online.`;
      const jsonLd = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        "name": `${label} Golf Cart`,
        "description": desc,
        "brand": { "@type": "Brand", "name": cart.make },
        "model": cart.model,
        "productionDate": cart.year,
        "category": "Golf Carts",
        "condition": cond === "New" ? "https://schema.org/NewCondition" : "https://schema.org/UsedCondition",
        "url": canonicalUrl,
        "offers": {
          "@type": "Offer",
          "seller": { "@type": "Organization", "name": "TIGON USA", "telephone": PHONE },
          "availability": "https://schema.org/InStock",
          "priceCurrency": "USD",
          "url": canonicalUrl,
          "hasMerchantReturnPolicy": {
            "@type": "MerchantReturnPolicy",
            "applicableCountry": "US"
          }
        }
      });
      const bodyHtml = wrapBody(
        h1Tag(`${label} Golf Cart for Sale`) +
        pTag(desc) +
        featureList([
          `Condition: ${cond}`,
          `Make: ${cart.make}`,
          `Model: ${cart.model}`,
          `Year: ${cart.year}`,
          ...(cart.color ? [`Color: ${cart.color}`] : []),
          "0% APR Financing Available",
          `Call Now: ${PHONE_DISPLAY}`
        ]) +
        ctaRow()
      );
      return { title, description: desc, ogTitle: `${label} Golf Cart — TIGON USA`, ogDescription: `${cond} ${label}${colorNote} golf cart available at TIGON USA. Photos, pricing & 0% financing. Shop now or call ${PHONE_DISPLAY}.`, jsonLd, bodyHtml };
    }
    const slug = seg1.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    const title = `${slug} Golf Cart for Sale | TIGON USA`;
    const desc = `View the ${slug} golf cart at TIGON USA. Photos, specifications, pricing, and 0% financing available. Call ${PHONE_DISPLAY} to learn more.`;
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      "name": `${slug} Golf Cart`,
      "description": desc,
      "category": "Golf Carts",
      "url": canonicalUrl,
      "offers": { "@type": "Offer", "seller": { "@type": "Organization", "name": "TIGON USA" }, "availability": "https://schema.org/InStock", "priceCurrency": "USD", "url": canonicalUrl }
    });
    const bodyHtml = wrapBody(
      h1Tag(`${slug} Golf Cart for Sale`) +
      pTag(desc) +
      ctaRow()
    );
    return { title, description: desc, ogTitle: `${slug} Golf Cart — TIGON USA`, ogDescription: `${slug} golf cart available at TIGON USA. Pricing, photos & 0% financing. Call ${PHONE_DISPLAY}.`, jsonLd, bodyHtml };
  }

  // ─── Brand pages ──────────────────────────────────────────────────────────

  if (seg0 === "brands" && seg1 && !seg2) {
    const brand = slugToDisplayName(seg1);
    const title = `${brand} Golf Carts for Sale | TIGON USA Dealership`;
    const desc = `Shop ${brand} golf carts at TIGON USA. Browse the full ${brand} lineup — electric, gas, street-legal, and custom models. 0% financing available. Call ${PHONE_DISPLAY}.`;
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": `${brand} Golf Carts — TIGON USA`,
      "description": desc,
      "url": canonicalUrl,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": `New ${brand} Golf Carts`, "url": `${BASE_URL}/inventory/new` },
        { "@type": "ListItem", "position": 2, "name": `Used ${brand} Golf Carts`, "url": `${BASE_URL}/inventory/used` }
      ]
    });
    const bodyHtml = wrapBody(
      h1Tag(`${brand} Golf Carts for Sale`) +
      pTag(desc) +
      featureList([
        `New ${brand} Golf Carts`,
        `Used ${brand} Golf Carts`,
        `${brand} Electric Models`,
        `${brand} Street-Legal Golf Carts`,
        "0% Financing Available",
        `Call: ${PHONE_DISPLAY}`
      ]) +
      ctaRow()
    );
    return { title, description: desc, ogTitle: `${brand} Golf Carts | TIGON USA`, ogDescription: `Browse ${brand} golf carts at TIGON USA. New & used models with 0% financing. Call ${PHONE_DISPLAY}.`, jsonLd, bodyHtml };
  }

  if (seg0 === "brands" && seg1 && seg2) {
    const brand = slugToDisplayName(seg1);
    const model = slugToDisplayName(seg2);
    const title = `${brand} ${model} Golf Cart | TIGON USA Dealership`;
    const desc = `Learn about the ${brand} ${model} golf cart at TIGON USA. Full specs, photos, and pricing. Electric and street-legal golf carts with 0% financing. Call ${PHONE_DISPLAY}.`;
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      "name": `${brand} ${model} Golf Cart`,
      "description": desc,
      "brand": { "@type": "Brand", "name": brand },
      "model": model,
      "category": "Golf Carts",
      "url": canonicalUrl,
      "offers": { "@type": "Offer", "seller": { "@type": "Organization", "name": "TIGON USA" }, "priceCurrency": "USD", "url": canonicalUrl }
    });
    const bodyHtml = wrapBody(
      h1Tag(`${brand} ${model} Golf Cart`) +
      pTag(desc) +
      featureList([`Brand: ${brand}`, `Model: ${model}`, "Electric & Gas Options", "Street-Legal Available", "0% Financing", `Call: ${PHONE_DISPLAY}`]) +
      ctaRow()
    );
    return { title, description: desc, ogTitle: `${brand} ${model} | TIGON USA`, ogDescription: `${brand} ${model} golf cart at TIGON USA. Specs, pricing & 0% financing. Call ${PHONE_DISPLAY}.`, jsonLd, bodyHtml };
  }

  // ─── Dealership pages ─────────────────────────────────────────────────────

  if (seg0 === "dealerships" && !seg1) {
    const title = "TIGON USA Golf Cart Dealership Locations | Find a Store Near You";
    const desc = "Find a TIGON USA golf cart dealership near you. Locations across Pennsylvania, New Jersey, Delaware, North Carolina, Indiana, Virginia, and Florida. Shop golf carts in person or buy online.";
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AutoDealer",
      "name": "TIGON USA Golf Carts",
      "description": desc,
      "url": canonicalUrl,
      "telephone": PHONE,
      "areaServed": ["Pennsylvania", "New Jersey", "Delaware", "North Carolina", "Indiana", "Virginia", "Florida"]
    });
    const bodyHtml = wrapBody(
      h1Tag("TIGON USA Golf Cart Dealership Locations") +
      pTag(desc) +
      featureList(["Bristol, PA", "Quakertown, PA", "Stroudsburg, PA", "Reading, PA", "Harrisburg, PA", "Wilmington, DE", "Cherry Hill, NJ", "Moorestown, NJ", "Raleigh, NC", "Indianapolis, IN", "Winchester, VA", "Richmond, VA", "Jacksonville, FL", "Orlando, FL"]) +
      ctaRow()
    );
    return { title, description: desc, ogTitle: "TIGON USA Golf Cart Dealership Locations", ogDescription: "Find a TIGON USA golf cart dealership near you. Locations in PA, NJ, DE, NC, IN, VA & FL.", jsonLd, bodyHtml };
  }

  if (seg0 === "dealerships" && seg1) {
    const city = slugToDisplayName(seg1);
    const title = `${city} Golf Cart Dealership | TIGON USA`;
    const desc = `Visit TIGON USA's ${city} golf cart dealership. Shop new and used golf carts from Denago, Evolution, Swift EV & more. Test drives available. Call ${PHONE_DISPLAY}.`;
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AutoDealer",
      "name": `TIGON USA Golf Carts — ${city}`,
      "description": desc,
      "url": canonicalUrl,
      "telephone": PHONE,
      "hasMap": `https://maps.google.com/?q=TIGON+USA+${encodeURIComponent(city)}`,
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    });
    const bodyHtml = wrapBody(
      h1Tag(`${city} Golf Cart Dealership — TIGON USA`) +
      pTag(desc) +
      featureList(["New Golf Carts", "Used Golf Carts", "Test Drives Available", "Electric & Gas Models", "Street-Legal Golf Carts", "0% APR Financing", `Call: ${PHONE_DISPLAY}`]) +
      ctaRow()
    );
    return { title, description: desc, ogTitle: `TIGON USA Golf Cart Dealership — ${city}`, ogDescription: `Shop golf carts at TIGON USA ${city}. New & used electric and street-legal carts. 0% financing. Call ${PHONE_DISPLAY}.`, jsonLd, bodyHtml };
  }

  // ─── Financing ────────────────────────────────────────────────────────────

  if (seg0 === "financing") {
    const title = "Golf Cart Financing | 0% APR Available | TIGON USA";
    const desc = "Apply for golf cart financing at TIGON USA. 0% APR financing available on new golf carts. Fast approvals, flexible terms, and no hidden fees. Apply online or call 1-844-844-6638.";
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FinancialProduct",
      "name": "Golf Cart Financing — 0% APR",
      "description": desc,
      "url": canonicalUrl,
      "provider": { "@type": "Organization", "name": "TIGON USA", "telephone": PHONE },
      "annualPercentageRate": 0,
      "feesAndCommissionsSpecification": "No hidden fees. 0% APR on qualifying new golf cart purchases."
    });
    const bodyHtml = wrapBody(
      h1Tag("Golf Cart Financing — 0% APR Available") +
      pTag(desc) +
      featureList(["0% APR on New Golf Carts", "Fast Online Approval", "Flexible Loan Terms", "No Hidden Fees", "Apply Online in Minutes", `Call: ${PHONE_DISPLAY}`]) +
      ctaRow()
    );
    return { title, description: desc, ogTitle: "Golf Cart Financing — 0% APR | TIGON USA", ogDescription: "Apply for 0% APR golf cart financing at TIGON USA. Fast approvals, flexible terms. Call 1-844-844-6638.", jsonLd, bodyHtml };
  }

  // ─── About ────────────────────────────────────────────────────────────────

  if (seg0 === "about") {
    const title = "About TIGON USA | Premier Golf Cart Dealership";
    const desc = "Learn about TIGON USA, the premier golf cart dealership serving the Eastern US. 14 locations across PA, NJ, DE, NC, IN, VA & FL. New & used golf carts with 0% financing.";
    const jsonLd = JSON.stringify({ ...orgSchema(), "description": desc, "numberOfEmployees": { "@type": "QuantitativeValue", "value": 100 } });
    const bodyHtml = wrapBody(h1Tag("About TIGON USA — Premier Golf Cart Dealership") + pTag(desc) + ctaRow());
    return { title, description: desc, ogTitle: "About TIGON USA | Golf Cart Dealership", ogDescription: "TIGON USA — premier golf cart dealership with 14 locations across the Eastern US. New & used golf carts with 0% financing.", jsonLd, bodyHtml };
  }

  // ─── Contact ──────────────────────────────────────────────────────────────

  if (seg0 === "contact") {
    const title = `Contact TIGON USA | Call ${PHONE_DISPLAY}`;
    const desc = `Contact TIGON USA for golf cart sales, service, and financing. Call ${PHONE_DISPLAY} or find a dealership near you. Serving PA, NJ, DE, NC, IN, VA & FL.`;
    const jsonLd = JSON.stringify({ ...orgSchema(), "description": desc });
    const bodyHtml = wrapBody(h1Tag("Contact TIGON USA") + pTag(desc) + ctaRow());
    return { title, description: desc, ogTitle: "Contact TIGON USA", ogDescription: `Contact TIGON USA for golf cart sales and service. Call ${PHONE_DISPLAY} or visit one of our 14 dealership locations.`, jsonLd, bodyHtml };
  }

  // ─── State pages ──────────────────────────────────────────────────────────

  if (VALID_STATE_SLUGS.has(seg0) && !seg1) {
    const state = STATE_META[seg0];
    const title = state.title;
    const desc = state.desc;
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AutoDealer",
      "name": `TIGON USA Golf Carts — ${state.name}`,
      "description": desc,
      "url": canonicalUrl,
      "telephone": PHONE,
      "areaServed": {
        "@type": "State",
        "name": state.name,
        "addressCountry": "US",
        "addressRegion": state.abbr
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": `Golf Carts for Sale in ${state.name}`,
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Product", "name": `New Golf Carts in ${state.name}`, "category": "Golf Carts" } },
          { "@type": "Offer", "itemOffered": { "@type": "Product", "name": `Used Golf Carts in ${state.name}`, "category": "Golf Carts" } },
          { "@type": "Offer", "itemOffered": { "@type": "Product", "name": `Electric Golf Carts in ${state.name}`, "category": "Golf Carts" } },
          { "@type": "Offer", "itemOffered": { "@type": "Product", "name": `Street-Legal Golf Carts in ${state.name}`, "category": "Golf Carts" } }
        ]
      }
    });
    const bodyHtml = wrapBody(
      h1Tag(`Golf Carts for Sale in ${state.name}`) +
      pTag(desc) +
      pTag(`TIGON USA is your premier source for new and used golf carts in ${state.name}. We offer electric golf carts, gas golf carts, and street-legal golf cart models from top brands including Denago, Evolution, Swift EV, and more.`) +
      featureList([
        `New Golf Carts for Sale in ${state.name}`,
        `Used Golf Carts for Sale in ${state.name}`,
        `Electric Golf Carts in ${state.name}`,
        `Street-Legal Golf Carts in ${state.name}`,
        "0% APR Financing Available",
        `Call: ${PHONE_DISPLAY}`
      ]) +
      ctaRow()
    );
    return { title, description: desc, ogTitle: title, ogDescription: desc, jsonLd, bodyHtml };
  }

  // ─── County pages ─────────────────────────────────────────────────────────

  if (VALID_STATE_SLUGS.has(seg0) && seg1 && !seg2) {
    const state = STATE_META[seg0];
    const countyName = slugToDisplayName(seg1);
    const title = `Golf Carts for Sale in ${countyName} County, ${state.name} | TIGON USA`;
    const desc = `Shop new & used golf carts in ${countyName} County, ${state.name}. TIGON USA offers electric, gas, and street-legal golf carts with 0% financing. Browse inventory and call ${PHONE_DISPLAY}.`;
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AutoDealer",
      "name": `TIGON USA Golf Carts — ${countyName} County, ${state.name}`,
      "description": desc,
      "url": canonicalUrl,
      "telephone": PHONE,
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": `${countyName} County`,
        "containedInPlace": {
          "@type": "State",
          "name": state.name,
          "addressCountry": "US",
          "addressRegion": state.abbr
        }
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": `Golf Carts for Sale in ${countyName} County, ${state.name}`,
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Product", "name": `New Golf Carts in ${countyName} County`, "category": "Golf Carts" } },
          { "@type": "Offer", "itemOffered": { "@type": "Product", "name": `Used Golf Carts in ${countyName} County`, "category": "Golf Carts" } }
        ]
      }
    });
    const bodyHtml = wrapBody(
      h1Tag(`Golf Carts for Sale in ${countyName} County, ${state.name}`) +
      pTag(desc) +
      pTag(`Find the perfect golf cart in ${countyName} County, ${state.name}. TIGON USA offers a wide selection of new and used golf carts including electric, gas, and street-legal models with 0% financing.`) +
      featureList([
        `New Golf Carts in ${countyName} County, ${state.abbr}`,
        `Used Golf Carts in ${countyName} County, ${state.abbr}`,
        `Electric Golf Carts in ${countyName} County`,
        `Street-Legal Golf Carts in ${countyName} County`,
        "0% APR Financing Available",
        `Call: ${PHONE_DISPLAY}`
      ]) +
      ctaRow()
    );
    return { title, description: desc, ogTitle: title, ogDescription: desc, jsonLd, bodyHtml };
  }

  // ─── Town / municipality pages ────────────────────────────────────────────

  if (VALID_STATE_SLUGS.has(seg0) && seg1 && seg2) {
    const state = STATE_META[seg0];
    const countyName = slugToDisplayName(seg1);
    const townName = slugToDisplayName(seg2);
    const title = `Golf Carts for Sale in ${townName}, ${state.name} | TIGON USA`;
    const desc = `Find new & used golf carts for sale in ${townName}, ${countyName} County, ${state.name}. TIGON USA offers electric, street-legal & gas golf carts with 0% financing. Call ${PHONE_DISPLAY}.`;
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AutoDealer",
      "name": `TIGON USA Golf Carts — ${townName}, ${state.name}`,
      "description": desc,
      "url": canonicalUrl,
      "telephone": PHONE,
      "areaServed": {
        "@type": "City",
        "name": townName,
        "containedInPlace": {
          "@type": "AdministrativeArea",
          "name": `${countyName} County`,
          "containedInPlace": {
            "@type": "State",
            "name": state.name,
            "addressCountry": "US",
            "addressRegion": state.abbr
          }
        }
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": `Golf Carts for Sale in ${townName}, ${state.name}`,
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Product", "name": `New Golf Carts in ${townName}, ${state.abbr}`, "category": "Golf Carts" } },
          { "@type": "Offer", "itemOffered": { "@type": "Product", "name": `Used Golf Carts in ${townName}, ${state.abbr}`, "category": "Golf Carts" } },
          { "@type": "Offer", "itemOffered": { "@type": "Product", "name": `Electric Golf Carts in ${townName}`, "category": "Golf Carts" } },
          { "@type": "Offer", "itemOffered": { "@type": "Product", "name": `Street-Legal Golf Carts in ${townName}`, "category": "Golf Carts" } }
        ]
      }
    });
    const bodyHtml = wrapBody(
      h1Tag(`Golf Carts for Sale in ${townName}, ${state.name}`) +
      pTag(desc) +
      pTag(`${townName} is located in ${countyName} County, ${state.name}. TIGON USA brings the best selection of new and used golf carts directly to ${townName} — perfect for trails, parks, neighborhoods, and off-road fun.`) +
      featureList([
        `New Golf Carts in ${townName}, ${state.abbr}`,
        `Used Golf Carts in ${townName}, ${state.abbr}`,
        `${countyName} County, ${state.name} Golf Cart Dealer`,
        "Electric & Street-Legal Golf Carts",
        "Gas Golf Carts Available",
        "0% APR Financing",
        `Call: ${PHONE_DISPLAY}`
      ]) +
      ctaRow()
    );
    return { title, description: desc, ogTitle: title, ogDescription: desc, jsonLd, bodyHtml };
  }

  // ─── Fallback ─────────────────────────────────────────────────────────────

  const fallbackTitle = "TIGON USA | Active Dealership Golf Cart Inventory Resource";
  const fallbackDesc = "TIGON USA — Premier golf cart dealership. Browse new and used golf carts from top brands. Electric, gas, and street-legal models. 0% financing. Call 1-844-844-6638.";
  return {
    title: fallbackTitle,
    description: fallbackDesc,
    ogTitle: "TIGON USA | Golf Cart Dealership",
    ogDescription: "Browse 800+ new & used golf carts from TIGON USA. Electric, gas & street-legal models with 0% financing. Call 1-844-844-6638.",
    jsonLd: JSON.stringify({ ...orgSchema() }),
    bodyHtml: wrapBody(h1Tag("TIGON USA Golf Cart Dealership") + pTag(fallbackDesc) + ctaRow()),
  };
}

// ── Inject all meta + JSON-LD + pre-rendered body into the HTML ─────────────

export function injectMeta(html: string, meta: PageMeta, pathname: string): string {
  const baseUrl = "https://tigongolfcarts.com";
  const canonical = `${baseUrl}${pathname}`;
  const safeTitle = escapeHtml(meta.title);
  const safeDesc = escapeHtml(meta.description);
  const safeOgTitle = escapeHtml(meta.ogTitle);
  const safeOgDesc = escapeHtml(meta.ogDescription);

  const headTags = [
    `<title>${safeTitle}</title>`,
    `<meta name="description" content="${safeDesc}" />`,
    `<meta property="og:title" content="${safeOgTitle}" />`,
    `<meta property="og:description" content="${safeOgDesc}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="TIGON USA" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<script type="application/ld+json">${meta.jsonLd}</script>`,
  ].join("\n    ");

  return html
    .replace(/<title>[^<]*<\/title>/, "")
    .replace(/<meta name="description"[^>]*\/>/g, "")
    .replace(/<meta property="og:title"[^>]*\/>/g, "")
    .replace(/<meta property="og:description"[^>]*\/>/g, "")
    .replace(/<meta property="og:url"[^>]*\/>/g, "")
    .replace(/<meta property="og:type"[^>]*\/>/g, "")
    .replace(/<link rel="canonical"[^>]*\/>/g, "")
    .replace("</head>", `    ${headTags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${meta.bodyHtml}</div>`);
}
