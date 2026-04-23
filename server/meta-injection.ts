import { STATE_META, VALID_STATE_SLUGS, BRAND_SLUGS, slugToDisplayName, escapeHtml } from "./seo-data";

export interface PageMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogUrl?: string;
}

type CartLookup = (slug: string) => { make: string; model: string; year: string; condition: string; color?: string } | null;

export function generateMeta(pathname: string, lookupCart: CartLookup): PageMeta {
  const segments = pathname.replace(/^\//, "").replace(/\/$/, "").split("/").filter(Boolean);
  const [seg0, seg1, seg2] = segments;

  // ── Static / known routes ──────────────────────────────────────────────────

  if (!seg0 || seg0 === "") {
    return {
      title: "TIGON USA | Active Dealership Golf Cart Inventory Resource",
      description: "TIGON USA — Premier golf cart dealership with 800+ new and used golf carts in inventory. Shop street-legal electric and gas golf carts from Denago, Evolution, Swift EV & more. Call 1-844-844-6638.",
      ogTitle: "TIGON USA | Active Dealership Golf Cart Inventory Resource",
      ogDescription: "Browse 800+ new & used golf carts from TIGON USA. Electric, gas, and street-legal models. 0% financing available. Shop online or call 1-844-844-6638.",
    };
  }

  if (seg0 === "inventory" && !seg1) {
    return {
      title: "Golf Cart Inventory | TIGON USA — New & Used Golf Carts",
      description: "Browse the full TIGON USA golf cart inventory. New and used golf carts from top brands — electric, gas, street-legal, and lifted models. Filter by make, model, color, and location. 0% financing available.",
      ogTitle: "Golf Cart Inventory | TIGON USA",
      ogDescription: "Shop 800+ new & used golf carts from TIGON USA. Electric, gas & street-legal models from Denago, Evolution, Swift EV & more. 0% financing.",
    };
  }

  if (seg0 === "inventory" && seg1 === "new") {
    return {
      title: "New Golf Carts for Sale | TIGON USA Dealership",
      description: "Browse new golf carts for sale at TIGON USA. Electric, gas, and street-legal new golf carts from Denago, Evolution, Swift EV, Teko EV & more. 0% financing available on all new models.",
      ogTitle: "New Golf Carts for Sale | TIGON USA",
      ogDescription: "Shop new golf carts from TIGON USA. Electric, street-legal & gas models from top brands. 0% financing available. Call 1-844-844-6638.",
    };
  }

  if (seg0 === "inventory" && seg1 === "used") {
    return {
      title: "Used Golf Carts for Sale | TIGON USA Dealership",
      description: "Shop used golf carts for sale at TIGON USA. Pre-owned electric, gas, and street-legal golf carts in great condition. Competitively priced with 0% financing available.",
      ogTitle: "Used Golf Carts for Sale | TIGON USA",
      ogDescription: "Shop used golf carts at TIGON USA. Pre-owned electric & gas models in great condition. Competitive prices with 0% financing. Call 1-844-844-6638.",
    };
  }

  // ── Product / cart detail page ─────────────────────────────────────────────

  if (seg0 === "golfcart" && seg1) {
    const cart = lookupCart(seg1);
    if (cart) {
      const label = `${cart.year} ${cart.make} ${cart.model}`.trim();
      const cond = cart.condition === "Used" ? "Used" : "New";
      const colorNote = cart.color ? ` in ${cart.color}` : "";
      return {
        title: `${label} Golf Cart for Sale | TIGON USA`,
        description: `${cond} ${label}${colorNote} golf cart for sale at TIGON USA. View photos, specs, pricing, and financing options. Call 1-844-844-6638 or apply for 0% financing online.`,
        ogTitle: `${label} Golf Cart — TIGON USA`,
        ogDescription: `${cond} ${label}${colorNote} golf cart available at TIGON USA. Photos, pricing & 0% financing. Shop now or call 1-844-844-6638.`,
      };
    }
    const slug = seg1.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      title: `${slug} Golf Cart for Sale | TIGON USA`,
      description: `View the ${slug} golf cart at TIGON USA. Photos, specifications, pricing, and 0% financing available. Call 1-844-844-6638 to learn more.`,
      ogTitle: `${slug} Golf Cart — TIGON USA`,
      ogDescription: `${slug} golf cart available at TIGON USA. Pricing, photos & 0% financing. Call 1-844-844-6638.`,
    };
  }

  // ── Brand pages ────────────────────────────────────────────────────────────

  if (seg0 === "brands" && seg1 && !seg2) {
    const brand = slugToDisplayName(seg1);
    return {
      title: `${brand} Golf Carts for Sale | TIGON USA Dealership`,
      description: `Shop ${brand} golf carts at TIGON USA. Browse the full ${brand} lineup — electric, gas, street-legal, and custom models. 0% financing available. Call 1-844-844-6638.`,
      ogTitle: `${brand} Golf Carts | TIGON USA`,
      ogDescription: `Browse ${brand} golf carts at TIGON USA. New & used models with 0% financing. Call 1-844-844-6638.`,
    };
  }

  if (seg0 === "brands" && seg1 && seg2) {
    const brand = slugToDisplayName(seg1);
    const model = slugToDisplayName(seg2);
    return {
      title: `${brand} ${model} Golf Cart | TIGON USA Dealership`,
      description: `Learn about the ${brand} ${model} golf cart at TIGON USA. Full specs, photos, and pricing. Electric and street-legal golf carts with 0% financing. Call 1-844-844-6638.`,
      ogTitle: `${brand} ${model} | TIGON USA`,
      ogDescription: `${brand} ${model} golf cart at TIGON USA. Specs, pricing & 0% financing. Call 1-844-844-6638.`,
    };
  }

  // ── Dealership pages ───────────────────────────────────────────────────────

  if (seg0 === "dealerships" && !seg1) {
    return {
      title: "TIGON USA Golf Cart Dealership Locations | Find a Store Near You",
      description: "Find a TIGON USA golf cart dealership near you. Locations across Pennsylvania, New Jersey, Delaware, North Carolina, Indiana, Virginia, and Florida. Shop golf carts in person or buy online.",
      ogTitle: "TIGON USA Golf Cart Dealership Locations",
      ogDescription: "Find a TIGON USA golf cart dealership near you. Locations in PA, NJ, DE, NC, IN, VA & FL. Shop new & used golf carts in person.",
    };
  }

  if (seg0 === "dealerships" && seg1) {
    const city = slugToDisplayName(seg1);
    return {
      title: `${city} Golf Cart Dealership | TIGON USA`,
      description: `Visit TIGON USA's ${city} golf cart dealership. Shop new and used golf carts from Denago, Evolution, Swift EV & more. Test drives available. Call 1-844-844-6638.`,
      ogTitle: `TIGON USA Golf Cart Dealership — ${city}`,
      ogDescription: `Shop golf carts at TIGON USA ${city}. New & used electric and street-legal carts. 0% financing. Call 1-844-844-6638.`,
    };
  }

  // ── Financing / other static pages ────────────────────────────────────────

  if (seg0 === "financing") {
    return {
      title: "Golf Cart Financing | 0% APR Available | TIGON USA",
      description: "Apply for golf cart financing at TIGON USA. 0% APR financing available on new golf carts. Fast approvals, flexible terms, and no hidden fees. Apply online or call 1-844-844-6638.",
      ogTitle: "Golf Cart Financing — 0% APR | TIGON USA",
      ogDescription: "Apply for 0% APR golf cart financing at TIGON USA. Fast approvals, flexible terms. Call 1-844-844-6638.",
    };
  }

  if (seg0 === "about") {
    return {
      title: "About TIGON USA | Premier Golf Cart Dealership",
      description: "Learn about TIGON USA, the premier golf cart dealership serving the Eastern US. 14 locations across PA, NJ, DE, NC, IN, VA & FL. New & used golf carts with 0% financing.",
      ogTitle: "About TIGON USA | Golf Cart Dealership",
      ogDescription: "TIGON USA — premier golf cart dealership with 14 locations across the Eastern US. New & used golf carts with 0% financing.",
    };
  }

  if (seg0 === "contact") {
    return {
      title: "Contact TIGON USA | Call 1-844-844-6638",
      description: "Contact TIGON USA for golf cart sales, service, and financing. Call 1-844-844-6638 or find a dealership near you. Serving PA, NJ, DE, NC, IN, VA & FL.",
      ogTitle: "Contact TIGON USA",
      ogDescription: "Contact TIGON USA for golf cart sales and service. Call 1-844-844-6638 or visit one of our 14 dealership locations.",
    };
  }

  // ── State pages ────────────────────────────────────────────────────────────

  if (VALID_STATE_SLUGS.has(seg0) && !seg1) {
    const state = STATE_META[seg0];
    return {
      title: state.title,
      description: state.desc,
      ogTitle: state.title,
      ogDescription: state.desc,
    };
  }

  // ── County pages ───────────────────────────────────────────────────────────

  if (VALID_STATE_SLUGS.has(seg0) && seg1 && !seg2) {
    const state = STATE_META[seg0];
    const countyName = slugToDisplayName(seg1);
    const title = `Golf Carts for Sale in ${countyName} County, ${state.name} | TIGON USA`;
    const desc = `Shop new & used golf carts in ${countyName} County, ${state.name}. TIGON USA offers electric, gas, and street-legal golf carts with 0% financing. Browse inventory and call 1-844-844-6638.`;
    return { title, description: desc, ogTitle: title, ogDescription: desc };
  }

  // ── Town / municipality pages ──────────────────────────────────────────────

  if (VALID_STATE_SLUGS.has(seg0) && seg1 && seg2) {
    const state = STATE_META[seg0];
    const countyName = slugToDisplayName(seg1);
    const townName = slugToDisplayName(seg2);
    const title = `Golf Carts for Sale in ${townName}, ${state.name} | TIGON USA`;
    const desc = `Find new & used golf carts for sale in ${townName}, ${countyName} County, ${state.name}. TIGON USA offers electric, street-legal & gas golf carts with 0% financing. Call 1-844-844-6638.`;
    return { title, description: desc, ogTitle: title, ogDescription: desc };
  }

  // ── Fallback ────────────────────────────────────────────────────────────────

  return {
    title: "TIGON USA | Active Dealership Golf Cart Inventory Resource",
    description: "TIGON USA — Premier golf cart dealership. Browse new and used golf carts from top brands. Electric, gas, and street-legal models. 0% financing. Call 1-844-844-6638.",
    ogTitle: "TIGON USA | Golf Cart Dealership",
    ogDescription: "Browse 800+ new & used golf carts from TIGON USA. Electric, gas & street-legal models with 0% financing. Call 1-844-844-6638.",
  };
}

export function injectMeta(html: string, meta: PageMeta, pathname: string): string {
  const baseUrl = "https://tigongolfcarts.com";
  const canonical = `${baseUrl}${pathname}`;
  const safeTitle = escapeHtml(meta.title);
  const safeDesc = escapeHtml(meta.description);
  const safeOgTitle = escapeHtml(meta.ogTitle);
  const safeOgDesc = escapeHtml(meta.ogDescription);

  const metaTags = [
    `<title>${safeTitle}</title>`,
    `<meta name="description" content="${safeDesc}" />`,
    `<meta property="og:title" content="${safeOgTitle}" />`,
    `<meta property="og:description" content="${safeOgDesc}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="TIGON USA" />`,
    `<link rel="canonical" href="${canonical}" />`,
  ].join("\n    ");

  return html
    .replace(/<title>[^<]*<\/title>/, "")
    .replace(/<meta name="description"[^>]*\/>/g, "")
    .replace(/<meta property="og:title"[^>]*\/>/g, "")
    .replace(/<meta property="og:description"[^>]*\/>/g, "")
    .replace(/<meta property="og:url"[^>]*\/>/g, "")
    .replace(/<meta property="og:type"[^>]*\/>/g, "")
    .replace(/<link rel="canonical"[^>]*\/>/g, "")
    .replace("</head>", `    ${metaTags}\n  </head>`);
}
