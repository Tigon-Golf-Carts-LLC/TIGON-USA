import { STATE_META, VALID_STATE_SLUGS, slugToDisplayName, escapeHtml } from "./seo-data";
import type { InventorySSRItem } from "./routes";

export interface PageMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogUrl?: string;
  jsonLd: string;
  bodyHtml: string;
}

type CartLookup = (slug: string) => { make: string; model: string; year: string; condition: string; color?: string } | null;
type InventoryLookup = () => InventorySSRItem[];

const BASE_URL = "https://tigonusa.com";
const PHONE = "+18448446638";
const PHONE_DISPLAY = "1-844-844-6638";

// ── Shared HTML helpers ──────────────────────────────────────────────────────

const WRAPPER_STYLE = `font-family:system-ui,-apple-system,sans-serif;background:#0d0d0f;color:#ffffff;padding:40px 24px;min-height:100vh`;
const H1_STYLE = `color:#ae1832;font-size:2rem;font-weight:800;line-height:1.2;margin:0 0 16px`;
const H2_STYLE = `color:#ae1832;font-size:1.4rem;font-weight:700;margin:32px 0 12px`;
const P_STYLE = `color:#cccccc;font-size:1rem;line-height:1.6;max-width:760px;margin:0 0 14px`;
const LABEL_STYLE = `color:#888;font-size:0.8rem;text-transform:uppercase;letter-spacing:.05em`;
const BADGE_NEW = `background:#ae1832;color:#fff;padding:2px 8px;border-radius:4px;font-size:0.75rem;font-weight:700`;
const BADGE_USED = `background:#555;color:#fff;padding:2px 8px;border-radius:4px;font-size:0.75rem;font-weight:700`;
const CARD_STYLE = `background:#1a1a1c;border:1px solid #2a2a2e;border-radius:10px;overflow:hidden;text-decoration:none;color:inherit;display:flex;flex-direction:column`;
const GRID_STYLE = `display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px;margin:24px 0`;
const IMG_PLACEHOLDER = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='280' viewBox='0 0 400 280'%3E%3Crect width='400' height='280' fill='%23222'/%3E%3Ctext x='200' y='145' font-family='sans-serif' font-size='16' fill='%23555' text-anchor='middle'%3ENo Image Available%3C/text%3E%3C/svg%3E`;

function wrap(inner: string): string {
  return `<div id="tigon-ssr" style="${WRAPPER_STYLE}">${inner}</div>`;
}
function h1(text: string): string {
  return `<h1 style="${H1_STYLE}">${escapeHtml(text)}</h1>`;
}
function h2(text: string): string {
  return `<h2 style="${H2_STYLE}">${escapeHtml(text)}</h2>`;
}
function p(text: string): string {
  return `<p style="${P_STYLE}">${escapeHtml(text)}</p>`;
}
function ul(items: string[]): string {
  const lis = items.map(i => `<li style="margin:5px 0;color:#cccccc">${escapeHtml(i)}</li>`).join("");
  return `<ul style="padding-left:20px;margin:12px 0 20px">${lis}</ul>`;
}
function cta(): string {
  return `<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px">
    <a href="tel:${PHONE}" style="background:#ae1832;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:700;font-size:0.95rem" data-seo="cta-call">Call Now — ${PHONE_DISPLAY}</a>
    <a href="${BASE_URL}/financing" style="background:transparent;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:700;font-size:0.95rem;border:2px solid #ae1832" data-seo="cta-apply">Apply Now — 0% Financing</a>
  </div>`;
}

function formatPrice(price?: number, salePrice?: number): string {
  if (salePrice && salePrice > 0) return `$${salePrice.toLocaleString()}`;
  if (price && price > 0) return `$${price.toLocaleString()}`;
  return "Call for Price";
}

function cartCard(item: InventorySSRItem): string {
  const name = `${item.year} ${item.make} ${item.model}`.trim();
  const imgSrc = item.imageUrl || IMG_PLACEHOLDER;
  const imgAlt = escapeHtml(`${name} Golf Cart${item.color ? ` in ${item.color}` : ""}`);
  const badge = item.condition === "New"
    ? `<span style="${BADGE_NEW}">New</span>`
    : `<span style="${BADGE_USED}">Used</span>`;
  const price = formatPrice(item.price, item.salePrice);
  const specs = [
    item.year && `Year: ${item.year}`,
    item.make && `Make: ${item.make}`,
    item.model && `Model: ${item.model}`,
    item.color && `Color: ${item.color}`,
    item.powerType && `Power: ${item.powerType}`,
  ].filter(Boolean).join(" · ");

  return `<article style="${CARD_STYLE}" itemscope itemtype="https://schema.org/Product">
    <a href="${BASE_URL}/golfcart/${escapeHtml(item.slug)}" style="text-decoration:none;color:inherit" itemprop="url">
      <img
        src="${escapeHtml(imgSrc)}"
        alt="${imgAlt}"
        itemprop="image"
        loading="lazy"
        width="400"
        height="280"
        style="width:100%;height:200px;object-fit:cover;display:block;background:#111"
      />
      <div style="padding:14px 16px 18px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">${badge}
          <span style="${LABEL_STYLE}">${escapeHtml(item.condition)} Golf Cart</span>
        </div>
        <h3 style="color:#ffffff;font-size:1rem;font-weight:700;margin:0 0 6px;line-height:1.3" itemprop="name">${escapeHtml(name)} Golf Cart</h3>
        <p style="color:#aaa;font-size:0.82rem;margin:0 0 10px;line-height:1.5">${escapeHtml(specs)}</p>
        <p style="color:#ae1832;font-size:1.15rem;font-weight:800;margin:0" itemprop="offers" itemscope itemtype="https://schema.org/Offer">
          <span itemprop="priceCurrency" content="USD" style="display:none">USD</span>
          <span itemprop="price">${escapeHtml(price)}</span>
        </p>
      </div>
    </a>
  </article>`;
}

function cartGrid(items: InventorySSRItem[], heading: string): string {
  if (items.length === 0) return "";
  const cards = items.map(cartCard).join("\n");
  return `${h2(heading)}<div style="${GRID_STYLE}" itemscope itemtype="https://schema.org/ItemList">${cards}</div>`;
}

// ── JSON-LD helpers ──────────────────────────────────────────────────────────

function orgSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "TIGON USA",
    "url": BASE_URL,
    "telephone": PHONE,
    "logo": `${BASE_URL}/tigon-logo.png`,
    "contactPoint": { "@type": "ContactPoint", "telephone": PHONE, "contactType": "sales", "areaServed": "US", "availableLanguage": "English" }
  };
}

function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": BASE_URL,
    "name": "TIGON USA Golf Carts",
    "potentialAction": { "@type": "SearchAction", "target": `${BASE_URL}/inventory?q={search_term_string}`, "query-input": "required name=search_term_string" }
  };
}

function localBizSchema(name: string, description: string, url: string, areaServed: object) {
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
    "areaServed": areaServed,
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

function itemListJsonLd(name: string, description: string, url: string, items: InventorySSRItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": name,
    "description": description,
    "url": url,
    "numberOfItems": items.length,
    "itemListElement": items.slice(0, 20).map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": `${item.year} ${item.make} ${item.model} Golf Cart`,
      "url": `${BASE_URL}/golfcart/${item.slug}`,
      "image": item.imageUrl || undefined,
      "item": {
        "@type": "Product",
        "name": `${item.year} ${item.make} ${item.model} Golf Cart`,
        "brand": { "@type": "Brand", "name": item.make },
        "offers": {
          "@type": "Offer",
          "availability": "https://schema.org/InStock",
          "priceCurrency": "USD",
          "price": item.salePrice || item.price || undefined,
          "url": `${BASE_URL}/golfcart/${item.slug}`
        }
      }
    }))
  };
}

// ── Main generator ─────────────────────────────────────────────────────────

export function generateMeta(pathname: string, lookupCart: CartLookup, getInventory: InventoryLookup): PageMeta {
  const segments = pathname.replace(/^\//, "").replace(/\/$/, "").split("/").filter(Boolean);
  const [seg0, seg1, seg2] = segments;
  const canonicalUrl = `${BASE_URL}${pathname}`;

  // ── Home ─────────────────────────────────────────────────────────────────

  if (!seg0 || seg0 === "") {
    const title = "TIGON USA | Active Dealership Golf Cart Inventory Resource";
    const desc = "TIGON USA — Premier golf cart dealership with 800+ new and used golf carts in inventory. Shop street-legal electric and gas golf carts from Denago, Evolution, Swift EV & more. Call 1-844-844-6638.";
    const featured = getInventory().slice(0, 12);
    const jsonLd = JSON.stringify([orgSchema(), websiteSchema()]);
    const bodyHtml = wrap(
      h1("TIGON USA — Active Dealership Golf Cart Inventory Resource") +
      p(desc) +
      p("Browse our extensive selection of new and used golf carts from top brands including Denago, Evolution, Swift EV, Teko EV, Tara EV, ICON, Epic, Club Car, and more. Street-legal electric carts, gas carts, lifted carts, and utility models available.") +
      ul(["800+ New & Used Golf Carts in Stock", "Electric, Gas & Street-Legal Models", "Top Brands: Denago, Evolution, Swift EV, Teko EV & More", "0% APR Financing Available", "14 Dealership Locations Across the Eastern US", `Call: ${PHONE_DISPLAY}`]) +
      cta() +
      cartGrid(featured, "Featured Golf Cart Inventory")
    );
    return { title, description: desc, ogTitle: title, ogDescription: "Browse 800+ new & used golf carts from TIGON USA. Electric, gas, and street-legal models. 0% financing. Call 1-844-844-6638.", jsonLd, bodyHtml };
  }

  // ── Inventory — all ──────────────────────────────────────────────────────

  if (seg0 === "inventory" && !seg1) {
    const title = "Golf Cart Inventory | TIGON USA — New & Used Golf Carts";
    const desc = "Browse the full TIGON USA golf cart inventory. New and used golf carts from top brands — electric, gas, street-legal, and lifted models. Filter by make, model, color, and location. 0% financing available.";
    const all = getInventory().slice(0, 24);
    const jsonLd = JSON.stringify(itemListJsonLd("TIGON USA Golf Cart Inventory", desc, canonicalUrl, all));
    const bodyHtml = wrap(
      h1("Golf Cart Inventory — New & Used Golf Carts for Sale") +
      p(desc) +
      p("Shop the complete TIGON USA golf cart inventory. We carry new and used electric golf carts, gas golf carts, and street-legal golf carts from premium brands. Use our filters to find the perfect cart by make, model, color, seating, drivetrain, and location.") +
      ul(["New Golf Carts", "Used Golf Carts", "Electric Models", "Gas Models", "Street-Legal Golf Carts", "Lifted Golf Carts", "0% Financing Available"]) +
      cta() +
      cartGrid(all, "Golf Carts for Sale — Browse Inventory")
    );
    return { title, description: desc, ogTitle: "Golf Cart Inventory | TIGON USA", ogDescription: "Shop 800+ new & used golf carts from TIGON USA. Electric, gas & street-legal models. 0% financing.", jsonLd, bodyHtml };
  }

  // ── Inventory — new ──────────────────────────────────────────────────────

  if (seg0 === "inventory" && seg1 === "new") {
    const title = "New Golf Carts for Sale | TIGON USA Dealership";
    const desc = "Browse new golf carts for sale at TIGON USA. Electric, gas, and street-legal new golf carts from Denago, Evolution, Swift EV, Teko EV & more. 0% financing available on all new models.";
    const newCarts = getInventory().filter(c => c.condition === "New").slice(0, 24);
    const jsonLd = JSON.stringify(itemListJsonLd("New Golf Carts for Sale — TIGON USA", desc, canonicalUrl, newCarts));
    const bodyHtml = wrap(
      h1("New Golf Carts for Sale") +
      p(desc) +
      p("TIGON USA carries a wide selection of brand-new golf carts including electric street-legal models, gas-powered carts, lifted carts, and utility vehicles from top manufacturers. All new carts qualify for 0% APR financing.") +
      ul(["Brand New Golf Carts", "Electric Street-Legal Models", "Gas Golf Carts", "Lifted Carts", "0% APR Financing on All New Models", "Top Brands: Denago, Evolution, Swift EV, Teko EV"]) +
      cta() +
      cartGrid(newCarts, "New Golf Carts in Stock")
    );
    return { title, description: desc, ogTitle: "New Golf Carts for Sale | TIGON USA", ogDescription: "Shop new golf carts from TIGON USA. Electric, street-legal & gas models. 0% financing. Call 1-844-844-6638.", jsonLd, bodyHtml };
  }

  // ── Inventory — used ─────────────────────────────────────────────────────

  if (seg0 === "inventory" && seg1 === "used") {
    const title = "Used Golf Carts for Sale | TIGON USA Dealership";
    const desc = "Shop used golf carts for sale at TIGON USA. Pre-owned electric, gas, and street-legal golf carts in great condition. Competitively priced with 0% financing available.";
    const usedCarts = getInventory().filter(c => c.condition === "Used").slice(0, 24);
    const jsonLd = JSON.stringify(itemListJsonLd("Used Golf Carts for Sale — TIGON USA", desc, canonicalUrl, usedCarts));
    const bodyHtml = wrap(
      h1("Used Golf Carts for Sale") +
      p(desc) +
      p("Browse TIGON USA's inventory of pre-owned golf carts. Our used golf carts are inspected and ready to drive. We offer used electric golf carts, used gas golf carts, and used street-legal golf carts at competitive prices.") +
      ul(["Pre-Owned Golf Carts", "Used Electric Golf Carts", "Used Gas Golf Carts", "Competitively Priced", "0% Financing Available", "Inspected & Ready to Drive"]) +
      cta() +
      cartGrid(usedCarts, "Used Golf Carts in Stock")
    );
    return { title, description: desc, ogTitle: "Used Golf Carts for Sale | TIGON USA", ogDescription: "Shop used golf carts at TIGON USA. Pre-owned electric & gas models. 0% financing. Call 1-844-844-6638.", jsonLd, bodyHtml };
  }

  // ── Product / cart detail ─────────────────────────────────────────────────

  if (seg0 === "golfcart" && seg1) {
    const cart = lookupCart(seg1);
    if (cart) {
      const name = `${cart.year} ${cart.make} ${cart.model}`.trim();
      const cond = cart.condition === "Used" ? "Used" : "New";
      const colorNote = cart.color ? ` in ${cart.color}` : "";
      const title = `${name} Golf Cart for Sale | TIGON USA`;
      const desc = `${cond} ${name}${colorNote} golf cart for sale at TIGON USA. View photos, specs, pricing, and financing options. Call ${PHONE_DISPLAY} or apply for 0% financing online.`;
      const related = getInventory().filter(c => c.make.toLowerCase() === cart.make.toLowerCase() && `${c.year}-${c.make}-${c.model}`.toLowerCase() !== `${cart.year}-${cart.make}-${cart.model}`.toLowerCase()).slice(0, 8);
      const jsonLd = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        "name": `${name} Golf Cart`,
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
          "url": canonicalUrl
        }
      });
      const bodyHtml = wrap(
        h1(`${name} Golf Cart for Sale`) +
        p(desc) +
        p(`The ${name} golf cart is available at TIGON USA with competitive pricing and 0% APR financing. This ${cond.toLowerCase()} ${cart.make} golf cart${colorNote} is ready for purchase. Contact our team today to schedule a test drive or get a quote.`) +
        ul([
          `Condition: ${cond} Golf Cart`,
          `Make: ${cart.make}`,
          `Model: ${cart.model}`,
          `Year: ${cart.year}`,
          ...(cart.color ? [`Color: ${cart.color}`] : []),
          "0% APR Financing Available",
          `Call: ${PHONE_DISPLAY}`
        ]) +
        cta() +
        (related.length > 0 ? cartGrid(related, `More ${cart.make} Golf Carts for Sale`) : "")
      );
      return { title, description: desc, ogTitle: `${name} Golf Cart — TIGON USA`, ogDescription: `${cond} ${name}${colorNote} golf cart at TIGON USA. Photos, pricing & 0% financing. Call ${PHONE_DISPLAY}.`, jsonLd, bodyHtml };
    }
    const slug = seg1.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    const title = `${slug} Golf Cart for Sale | TIGON USA`;
    const desc = `View the ${slug} golf cart at TIGON USA. Photos, specifications, pricing, and 0% financing available. Call ${PHONE_DISPLAY} to learn more.`;
    const jsonLd = JSON.stringify({ "@context": "https://schema.org", "@type": "Product", "name": `${slug} Golf Cart`, "description": desc, "category": "Golf Carts", "url": canonicalUrl, "offers": { "@type": "Offer", "seller": { "@type": "Organization", "name": "TIGON USA" }, "availability": "https://schema.org/InStock", "priceCurrency": "USD", "url": canonicalUrl } });
    const bodyHtml = wrap(h1(`${slug} Golf Cart for Sale`) + p(desc) + cta());
    return { title, description: desc, ogTitle: `${slug} Golf Cart — TIGON USA`, ogDescription: `${slug} golf cart at TIGON USA. Pricing, photos & 0% financing. Call ${PHONE_DISPLAY}.`, jsonLd, bodyHtml };
  }

  // ── Brand pages ───────────────────────────────────────────────────────────

  if (seg0 === "brands" && seg1 && !seg2) {
    const brand = slugToDisplayName(seg1);
    const brandKey = seg1.replace(/-/g, "_").toLowerCase();
    const title = `${brand} Golf Carts for Sale | TIGON USA Dealership`;
    const desc = `Shop ${brand} golf carts at TIGON USA. Browse the full ${brand} lineup — electric, gas, street-legal, and custom models. 0% financing available. Call ${PHONE_DISPLAY}.`;
    const brandCarts = getInventory().filter(c => c.make.toLowerCase().replace(/[^a-z0-9]/g, "_") === brandKey || c.make.toLowerCase() === brand.toLowerCase()).slice(0, 24);
    const jsonLd = JSON.stringify(itemListJsonLd(`${brand} Golf Carts — TIGON USA`, desc, canonicalUrl, brandCarts));
    const bodyHtml = wrap(
      h1(`${brand} Golf Carts for Sale`) +
      p(desc) +
      p(`TIGON USA is an authorized ${brand} golf cart dealer. Explore the complete ${brand} lineup including electric models, gas-powered carts, and street-legal golf carts. Our experts can help you find the perfect ${brand} model for your needs.`) +
      ul([`New ${brand} Golf Carts`, `Used ${brand} Golf Carts`, `${brand} Electric Models`, `${brand} Street-Legal Golf Carts`, "0% Financing Available", `Call: ${PHONE_DISPLAY}`]) +
      cta() +
      cartGrid(brandCarts, `${brand} Golf Carts in Stock`)
    );
    return { title, description: desc, ogTitle: `${brand} Golf Carts | TIGON USA`, ogDescription: `Browse ${brand} golf carts at TIGON USA. New & used models with 0% financing. Call ${PHONE_DISPLAY}.`, jsonLd, bodyHtml };
  }

  if (seg0 === "brands" && seg1 && seg2) {
    const brand = slugToDisplayName(seg1);
    const model = slugToDisplayName(seg2);
    const title = `${brand} ${model} Golf Cart | TIGON USA Dealership`;
    const desc = `Learn about the ${brand} ${model} golf cart at TIGON USA. Full specs, photos, and pricing. Electric and street-legal golf carts with 0% financing. Call ${PHONE_DISPLAY}.`;
    const jsonLd = JSON.stringify({ "@context": "https://schema.org", "@type": "Product", "name": `${brand} ${model} Golf Cart`, "description": desc, "brand": { "@type": "Brand", "name": brand }, "model": model, "category": "Golf Carts", "url": canonicalUrl, "offers": { "@type": "Offer", "seller": { "@type": "Organization", "name": "TIGON USA" }, "priceCurrency": "USD", "url": canonicalUrl } });
    const bodyHtml = wrap(
      h1(`${brand} ${model} Golf Cart`) +
      p(desc) +
      p(`The ${brand} ${model} is a premium golf cart available at TIGON USA. Browse photos, specifications, and available color options. Financing available at 0% APR.`) +
      ul([`Brand: ${brand}`, `Model: ${model}`, "Electric & Gas Options", "Street-Legal Available", "0% Financing", `Call: ${PHONE_DISPLAY}`]) +
      cta()
    );
    return { title, description: desc, ogTitle: `${brand} ${model} | TIGON USA`, ogDescription: `${brand} ${model} golf cart at TIGON USA. Specs, pricing & 0% financing. Call ${PHONE_DISPLAY}.`, jsonLd, bodyHtml };
  }

  // ── Dealership pages ──────────────────────────────────────────────────────

  if (seg0 === "dealerships" && !seg1) {
    const title = "TIGON USA Golf Cart Dealership Locations | Find a Store Near You";
    const desc = "Find a TIGON USA golf cart dealership near you. Locations across Pennsylvania, New Jersey, Delaware, North Carolina, Indiana, Virginia, and Florida. Shop golf carts in person or buy online.";
    const jsonLd = JSON.stringify({ "@context": "https://schema.org", "@type": "AutoDealer", "name": "TIGON USA Golf Carts", "description": desc, "url": canonicalUrl, "telephone": PHONE, "areaServed": ["Pennsylvania", "New Jersey", "Delaware", "North Carolina", "Indiana", "Virginia", "Florida"] });
    const bodyHtml = wrap(
      h1("TIGON USA Golf Cart Dealership Locations") +
      p(desc) +
      p("Visit one of our 14 TIGON USA golf cart dealership locations across the Eastern United States. Our knowledgeable sales team can help you find the perfect new or used golf cart. Test drives available at all locations.") +
      ul(["Bristol, PA", "Quakertown, PA", "Stroudsburg, PA", "Reading, PA", "Harrisburg, PA", "Wilmington, DE", "Cherry Hill, NJ", "Moorestown, NJ", "Raleigh, NC", "Indianapolis, IN", "Winchester, VA", "Richmond, VA", "Jacksonville, FL", "Orlando, FL"]) +
      cta()
    );
    return { title, description: desc, ogTitle: "TIGON USA Golf Cart Dealership Locations", ogDescription: "Find a TIGON USA golf cart dealership near you. Locations in PA, NJ, DE, NC, IN, VA & FL.", jsonLd, bodyHtml };
  }

  if (seg0 === "dealerships" && seg1) {
    const city = slugToDisplayName(seg1);
    const title = `${city} Golf Cart Dealership | TIGON USA`;
    const desc = `Visit TIGON USA's ${city} golf cart dealership. Shop new and used golf carts from Denago, Evolution, Swift EV & more. Test drives available. Call ${PHONE_DISPLAY}.`;
    const featured = getInventory().slice(0, 12);
    const jsonLd = JSON.stringify({ "@context": "https://schema.org", "@type": "AutoDealer", "name": `TIGON USA Golf Carts — ${city}`, "description": desc, "url": canonicalUrl, "telephone": PHONE, "openingHoursSpecification": { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], "opens": "09:00", "closes": "18:00" } });
    const bodyHtml = wrap(
      h1(`${city} Golf Cart Dealership — TIGON USA`) +
      p(desc) +
      p(`The TIGON USA ${city} dealership carries a full selection of new and used golf carts including electric, gas, and street-legal models. Our ${city} location offers test drives, expert advice, and convenient financing with 0% APR available.`) +
      ul(["New Golf Carts", "Used Golf Carts", "Test Drives Available", "Electric & Gas Models", "Street-Legal Golf Carts", "0% APR Financing", `Call: ${PHONE_DISPLAY}`]) +
      cta() +
      cartGrid(featured, "Featured Golf Cart Inventory")
    );
    return { title, description: desc, ogTitle: `TIGON USA Golf Cart Dealership — ${city}`, ogDescription: `Shop golf carts at TIGON USA ${city}. New & used electric and street-legal carts. 0% financing. Call ${PHONE_DISPLAY}.`, jsonLd, bodyHtml };
  }

  // ── Sitemap ────────────────────────────────────────────────────────────────

  if (seg0 === "sitemap") {
    const title = "Sitemap | TIGON USA Golf Cart Dealership";
    const desc = "Complete sitemap for TIGON USA — all pages including inventory, brands, dealership locations, state & county golf cart pages, financing, and policies.";
    const bodyHtml = wrap(
      h1("TIGON USA Website Sitemap") +
      p(desc) +
      ul(["Inventory Pages", "Brand Pages (DENAGO, EVOLUTION, SWIFT EV, TEKO EV, TARA EV & more)", "14 Dealership Locations", "50 State Golf Cart Pages", "3,200+ County Pages", "22,000+ Municipality Pages", "Financing & Policy Pages"])
    );
    return { title, description: desc, ogTitle: title, ogDescription: desc, jsonLd: "", bodyHtml };
  }

  // ── Financing ──────────────────────────────────────────────────────────────

  if (seg0 === "financing") {
    const title = "Golf Cart Financing | 0% APR Available | TIGON USA";
    const desc = "Apply for golf cart financing at TIGON USA. 0% APR financing available on new golf carts. Fast approvals, flexible terms, and no hidden fees. Apply online or call 1-844-844-6638.";
    const jsonLd = JSON.stringify({ "@context": "https://schema.org", "@type": "FinancialProduct", "name": "Golf Cart Financing — 0% APR", "description": desc, "url": canonicalUrl, "provider": { "@type": "Organization", "name": "TIGON USA", "telephone": PHONE }, "annualPercentageRate": 0, "feesAndCommissionsSpecification": "No hidden fees. 0% APR on qualifying new golf cart purchases." });
    const bodyHtml = wrap(
      h1("Golf Cart Financing — 0% APR Available at TIGON USA") +
      p(desc) +
      p("Financing your golf cart is easy at TIGON USA. Apply online in minutes and get a fast decision. Our 0% APR financing is available on qualifying new golf cart purchases with flexible loan terms and no hidden fees. Our finance team will work with you to find the best payment plan.") +
      ul(["0% APR on New Golf Carts", "Fast Online Approval", "Flexible Loan Terms", "No Hidden Fees", "Apply Online in Minutes", `Call: ${PHONE_DISPLAY}`]) +
      cta()
    );
    return { title, description: desc, ogTitle: "Golf Cart Financing — 0% APR | TIGON USA", ogDescription: "Apply for 0% APR golf cart financing at TIGON USA. Fast approvals, flexible terms. Call 1-844-844-6638.", jsonLd, bodyHtml };
  }

  // ── About ─────────────────────────────────────────────────────────────────

  if (seg0 === "about") {
    const title = "About TIGON USA | Premier Golf Cart Dealership";
    const desc = "Learn about TIGON USA, the premier golf cart dealership serving the Eastern US. 14 locations across PA, NJ, DE, NC, IN, VA & FL. New & used golf carts with 0% financing.";
    const jsonLd = JSON.stringify({ ...orgSchema(), "description": desc });
    const bodyHtml = wrap(h1("About TIGON USA — Premier Golf Cart Dealership") + p(desc) + p("TIGON USA is committed to providing the best golf carts at the best prices backed by unmatched customer service. With 14 dealership locations across the Eastern United States, we make it easy to find, test, and purchase the perfect golf cart for your lifestyle.") + cta());
    return { title, description: desc, ogTitle: "About TIGON USA | Golf Cart Dealership", ogDescription: "TIGON USA — premier golf cart dealership with 14 locations. New & used golf carts with 0% financing.", jsonLd, bodyHtml };
  }

  // ── Contact ───────────────────────────────────────────────────────────────

  if (seg0 === "contact") {
    const title = `Contact TIGON USA | Call ${PHONE_DISPLAY}`;
    const desc = `Contact TIGON USA for golf cart sales, service, and financing. Call ${PHONE_DISPLAY} or find a dealership near you. Serving PA, NJ, DE, NC, IN, VA & FL.`;
    const jsonLd = JSON.stringify({ ...orgSchema(), "description": desc });
    const bodyHtml = wrap(h1("Contact TIGON USA") + p(desc) + p(`Our team is ready to help you find the perfect golf cart. Call us at ${PHONE_DISPLAY}, apply online for 0% financing, or visit one of our 14 dealership locations across the Eastern US.`) + cta());
    return { title, description: desc, ogTitle: "Contact TIGON USA", ogDescription: `Contact TIGON USA for golf cart sales and service. Call ${PHONE_DISPLAY} or visit one of our 14 locations.`, jsonLd, bodyHtml };
  }

  // ── State pages ───────────────────────────────────────────────────────────

  if (VALID_STATE_SLUGS.has(seg0) && !seg1) {
    const state = STATE_META[seg0];
    const title = state.title;
    const desc = state.desc;
    const featured = getInventory().slice(0, 12);
    const jsonLd = JSON.stringify(localBizSchema(
      `TIGON USA Golf Carts — ${state.name}`,
      desc,
      canonicalUrl,
      { "@type": "State", "name": state.name, "addressCountry": "US", "addressRegion": state.abbr }
    ));
    const bodyHtml = wrap(
      h1(`Golf Carts for Sale in ${state.name}`) +
      p(desc) +
      p(`TIGON USA is your premier source for new and used golf carts in ${state.name}. We offer electric golf carts, gas golf carts, and street-legal golf cart models from top brands including Denago, Evolution, Swift EV, Teko EV, ICON, and more. Browse our inventory online or call ${PHONE_DISPLAY} to speak with a ${state.name} golf cart specialist.`) +
      ul([
        `New Golf Carts for Sale in ${state.name}`,
        `Used Golf Carts for Sale in ${state.name}`,
        `Electric Golf Carts in ${state.name}`,
        `Street-Legal Golf Carts in ${state.name}`,
        `Gas Golf Carts in ${state.name}`,
        "0% APR Financing Available",
        `Call: ${PHONE_DISPLAY}`
      ]) +
      cta() +
      cartGrid(featured, `Featured Golf Cart Inventory — Available in ${state.name}`)
    );
    return { title, description: desc, ogTitle: title, ogDescription: desc, jsonLd, bodyHtml };
  }

  // ── County pages ──────────────────────────────────────────────────────────

  if (VALID_STATE_SLUGS.has(seg0) && seg1 && !seg2) {
    const state = STATE_META[seg0];
    const countyName = slugToDisplayName(seg1);
    const title = `Golf Carts for Sale in ${countyName} County, ${state.name} | TIGON USA`;
    const desc = `Shop new & used golf carts in ${countyName} County, ${state.name}. TIGON USA offers electric, gas, and street-legal golf carts with 0% financing. Browse inventory and call ${PHONE_DISPLAY}.`;
    const featured = getInventory().slice(0, 12);
    const jsonLd = JSON.stringify(localBizSchema(
      `TIGON USA Golf Carts — ${countyName} County, ${state.name}`,
      desc,
      canonicalUrl,
      { "@type": "AdministrativeArea", "name": `${countyName} County`, "containedInPlace": { "@type": "State", "name": state.name, "addressCountry": "US", "addressRegion": state.abbr } }
    ));
    const bodyHtml = wrap(
      h1(`Golf Carts for Sale in ${countyName} County, ${state.name}`) +
      p(desc) +
      p(`Find the perfect golf cart in ${countyName} County, ${state.name}. TIGON USA offers a wide selection of new and used golf carts including electric, gas, and street-legal models. Residents of ${countyName} County can browse our full inventory online and take advantage of 0% APR financing.`) +
      ul([
        `New Golf Carts in ${countyName} County, ${state.abbr}`,
        `Used Golf Carts in ${countyName} County, ${state.abbr}`,
        `Electric Golf Carts in ${countyName} County`,
        `Street-Legal Golf Carts in ${countyName} County`,
        `Gas Golf Carts in ${countyName} County`,
        "0% APR Financing Available",
        `Call: ${PHONE_DISPLAY}`
      ]) +
      cta() +
      cartGrid(featured, `Golf Carts Available to ${countyName} County Residents`)
    );
    return { title, description: desc, ogTitle: title, ogDescription: desc, jsonLd, bodyHtml };
  }

  // ── Town / municipality pages ─────────────────────────────────────────────

  if (VALID_STATE_SLUGS.has(seg0) && seg1 && seg2) {
    const state = STATE_META[seg0];
    const countyName = slugToDisplayName(seg1);
    const townName = slugToDisplayName(seg2);
    const title = `Golf Carts for Sale in ${townName}, ${state.name} | TIGON USA`;
    const desc = `Find new & used golf carts for sale in ${townName}, ${countyName} County, ${state.name}. TIGON USA offers electric, street-legal & gas golf carts with 0% financing. Call ${PHONE_DISPLAY}.`;
    const featured = getInventory().slice(0, 12);
    const jsonLd = JSON.stringify(localBizSchema(
      `TIGON USA Golf Carts — ${townName}, ${state.name}`,
      desc,
      canonicalUrl,
      { "@type": "City", "name": townName, "containedInPlace": { "@type": "AdministrativeArea", "name": `${countyName} County`, "containedInPlace": { "@type": "State", "name": state.name, "addressCountry": "US", "addressRegion": state.abbr } } }
    ));
    const bodyHtml = wrap(
      h1(`Golf Carts for Sale in ${townName}, ${state.name}`) +
      p(desc) +
      p(`${townName} is located in ${countyName} County, ${state.name}. TIGON USA brings the best selection of new and used golf carts directly to ${townName} — perfect for trails, parks, neighborhoods, and off-road fun. Browse electric golf carts, gas golf carts, and street-legal models available for delivery to ${townName}, ${state.abbr}.`) +
      ul([
        `New Golf Carts in ${townName}, ${state.abbr}`,
        `Used Golf Carts in ${townName}, ${state.abbr}`,
        `${countyName} County, ${state.name} Golf Cart Dealer`,
        `Electric Golf Carts near ${townName}`,
        `Street-Legal Golf Carts in ${townName}`,
        `Gas Golf Carts in ${townName}, ${state.abbr}`,
        "0% APR Financing",
        `Call: ${PHONE_DISPLAY}`
      ]) +
      cta() +
      cartGrid(featured, `Golf Carts Available near ${townName}, ${state.abbr}`)
    );
    return { title, description: desc, ogTitle: title, ogDescription: desc, jsonLd, bodyHtml };
  }

  // ── Fallback ──────────────────────────────────────────────────────────────

  const fallbackTitle = "TIGON USA | Active Dealership Golf Cart Inventory Resource";
  const fallbackDesc = "TIGON USA — Premier golf cart dealership. Browse new and used golf carts from top brands. Electric, gas, and street-legal models. 0% financing. Call 1-844-844-6638.";
  return {
    title: fallbackTitle,
    description: fallbackDesc,
    ogTitle: "TIGON USA | Golf Cart Dealership",
    ogDescription: "Browse 800+ new & used golf carts from TIGON USA. Electric, gas & street-legal models with 0% financing. Call 1-844-844-6638.",
    jsonLd: JSON.stringify(orgSchema()),
    bodyHtml: wrap(h1("TIGON USA Golf Cart Dealership") + p(fallbackDesc) + cta()),
  };
}

// ── Global sitewide JSON-LD blocks (injected on every page) ──────────────────

const GLOBAL_SERVICE_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Golf Cart Sales, Golf Cart Rentals, Golf Cart Repair, Golf Cart Towing, Golf Cart Parts, Golf Cart Maintenance, Golf Cart Service",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Tigon USA",
    "image": "https://tigonusa.com/favicon.ico",
    "telephone": [
      "1-844-844-6638", "215-595-8736", "609-840-0404", "570-580-0567",
      "302-546-0010", "570-344-4443", "984-489-0296", "574-703-0456",
      "804-792-0234", "732-908-7166", "732-998-8146", "803-596-0246",
      "419-402-8400", "352-453-0345", "609-551-0234"
    ],
    "url": "https://tigonusa.com/"
  },
  "areaServed": "United States",
  "availableChannel": {
    "@type": "ServiceChannel",
    "servicePhone": {
      "@type": "ContactPoint",
      "telephone": "1-844-844-6638",
      "contactType": "Customer Service"
    }
  },
  "description": "Offering new golf carts and used golf cart sales, as well as repair and maintenance services. We serve a wide geographical area with top-notch customer support and a range of solutions for all your golf cart needs.",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "USD",
    "price": "Contact for Pricing"
  }
});

const GLOBAL_RATING_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Tigon USA",
  "url": "https://tigonusa.com/",
  "image": "https://tigonusa.com/favicon.ico",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "bestRating": "5",
    "reviewCount": "242"
  }
});

const GLOBAL_PRODUCTS_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Product", "name": "New Golf Carts", "description": "A wide range of new golf carts for personal, commercial, or recreational use.", "brand": "Tigon USA", "url": "https://tigonusa.com/inventory/new", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "Used Golf Carts", "description": "Quality pre-owned golf carts available at affordable prices.", "brand": "Tigon USA", "url": "https://tigonusa.com/inventory/used", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "Low Speed Vehicles (LSV)", "description": "Street-legal low-speed vehicles for use in neighborhoods and other designated areas.", "brand": "Tigon USA", "url": "https://tigonusa.com/inventory", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "Neighborhood Electric Vehicles (NEV)", "description": "Eco-friendly electric vehicles designed for short-distance commuting within neighborhoods.", "brand": "Tigon USA", "url": "https://tigonusa.com/inventory", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "Medium Speed Vehicles (MSV)", "description": "Medium-speed vehicles perfect for safe and efficient transportation.", "brand": "Tigon USA", "url": "https://tigonusa.com/inventory", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "YAMAHA\u00ae Golf Carts", "description": "Premium Yamaha\u00ae golf carts available in various models.", "brand": "YAMAHA\u00ae", "url": "https://tigonusa.com/yamaha", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "TOMBERLIN\u00ae Golf Carts", "description": "High-performance Tomberlin\u00ae golf carts for residential and commercial use.", "brand": "TOMBERLIN\u00ae", "url": "https://tigonusa.com/tomberlin", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "SWIFT\u00ae Golf Carts", "description": "Swift\u00ae golf carts that offer a perfect balance of style and performance.", "brand": "SWIFT\u00ae", "url": "https://tigonusa.com/swift-ev", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "STAR EV\u00ae Golf Carts", "description": "Eco-friendly STAR EV\u00ae golf carts for a smooth ride and efficient performance.", "brand": "STAR EV\u00ae", "url": "https://tigonusa.com/star", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "ROYAL EV\u00ae Golf Carts", "description": "Luxurious and high-quality Royal EV\u00ae golf carts.", "brand": "ROYAL EV\u00ae", "url": "https://tigonusa.com/royal", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "ATLAS\u00ae Golf Carts", "description": "Rugged and dependable Atlas\u00ae golf carts for all your outdoor needs.", "brand": "ATLAS\u00ae", "url": "https://tigonusa.com/atlas", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "COLEMAN\u00ae Golf Carts", "description": "Electric COLEMAN\u00ae golf carts known for their advanced technology and efficiency.", "brand": "COLEMAN\u00ae", "url": "https://tigonusa.com/coleman", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "ICON\u00ae Golf Carts", "description": "Stylish and reliable ICON\u00ae golf carts for a premium experience.", "brand": "ICON\u00ae", "url": "https://tigonusa.com/icon", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "EZGO\u00ae Golf Carts", "description": "EZGO\u00ae golf carts that combine durability with comfort for an exceptional ride.", "brand": "EZGO\u00ae", "url": "https://tigonusa.com/ezgo", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "EVOLUTION\u00ae Golf Carts", "description": "Evolution\u00ae golf carts with modern designs and cutting-edge performance.", "brand": "EVOLUTION\u00ae", "url": "https://tigonusa.com/evolution", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "EPIC\u00ae Golf Carts", "description": "EPIC\u00ae golf carts designed for high performance and style.", "brand": "EPIC\u00ae", "url": "https://tigonusa.com/epic", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "DENAGO\u00ae Golf Carts", "description": "Innovative DENAGO\u00ae electric vehicles with state-of-the-art technology.", "brand": "DENAGO\u00ae", "url": "https://tigonusa.com/denago", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "CLUB CAR\u00ae Golf Carts", "description": "CLUB CAR\u00ae golf carts, known for their durability and innovative features.", "brand": "CLUB CAR\u00ae", "url": "https://tigonusa.com/club-car", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "BINTELLI\u00ae Golf Carts", "description": "Affordable and reliable BINTELLI\u00ae golf carts for various applications.", "brand": "BINTELLI\u00ae", "url": "https://tigonusa.com/bintelli", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "TARA\u00ae Golf Carts", "description": "Unique and customized TARA\u00ae golf carts designed to meet your specific needs.", "brand": "TARA\u00ae", "url": "https://tigonusa.com/tara-ev", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "TEKO\u00ae Golf Carts", "description": "Unique and customized TEKO\u00ae golf carts designed to meet your specific needs.", "brand": "TEKO\u00ae", "url": "https://tigonusa.com/teko-ev", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "COLUMBIA\u00ae Golf Carts", "description": "Unique and customized COLUMBIA\u00ae golf carts designed to meet your specific needs.", "brand": "COLUMBIA\u00ae", "url": "https://tigonusa.com/columbia", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "CRICKET\u00ae Golf Carts", "description": "Unique and customized CRICKET\u00ae golf carts designed to meet your specific needs.", "brand": "CRICKET\u00ae", "url": "https://tigonusa.com/cricket", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } },
    { "@type": "Product", "name": "CUSHMAN\u00ae Golf Carts", "description": "Unique and customized CUSHMAN\u00ae golf carts designed to meet your specific needs.", "brand": "CUSHMAN\u00ae", "url": "https://tigonusa.com/cushman", "offers": { "@type": "Offer", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "price": "Contact for Pricing" } }
  ]
});

// ── HTML injection ────────────────────────────────────────────────────────────

export function injectMeta(html: string, meta: PageMeta, pathname: string): string {
  const baseUrl = "https://tigonusa.com";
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
    `<script type="application/ld+json">${GLOBAL_SERVICE_LD}</script>`,
    `<script type="application/ld+json">${GLOBAL_RATING_LD}</script>`,
    `<script type="application/ld+json">${GLOBAL_PRODUCTS_LD}</script>`,
  ].join("\n    ");

  return html
    .replace(/[ \t]*<title>[^<]*<\/title>\n?/g, "")
    .replace(/[ \t]*<meta name="description"[^>]*\/>\n?/g, "")
    .replace(/[ \t]*<meta property="og:title"[^>]*\/>\n?/g, "")
    .replace(/[ \t]*<meta property="og:description"[^>]*\/>\n?/g, "")
    .replace(/[ \t]*<meta property="og:url"[^>]*\/>\n?/g, "")
    .replace(/[ \t]*<meta property="og:type"[^>]*\/>\n?/g, "")
    .replace(/[ \t]*<link rel="canonical"[^>]*\/>\n?/g, "")
    .replace(/(\n[ \t]*){3,}/g, "\n")
    .replace("</head>", `    ${headTags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${meta.bodyHtml}</div>`);
}
