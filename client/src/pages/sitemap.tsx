import { useState, useMemo, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ChevronDown, ChevronRight } from "lucide-react";
import { ALL_STATES } from "@/data/states";
import { COUNTIES, type CountyData } from "@/data/counties";
import { DEALERSHIPS } from "@/data/dealerships";

// ─────────────────────────────────────────────
// Static page data
// ─────────────────────────────────────────────

const PAGES_HIERARCHY = [
  { title: "Home", path: "/" },
  {
    title: "Golf Cart Inventory",
    path: "/inventory",
    children: [
      { title: "New Golf Carts", path: "/inventory/new" },
      { title: "Used Golf Carts", path: "/inventory/used" },
    ],
  },
  { title: "Apply for Financing", path: "/financing" },
  { title: "All Locations", path: "/location" },
  {
    title: "Brands",
    path: null,
    children: [
      { title: "DENAGO Golf Carts", path: "/denago" },
      { title: "EVOLUTION Golf Carts", path: "/evolution" },
      { title: "SWIFT EV Golf Carts", path: "/swift-ev" },
      { title: "TEKO EV Golf Carts", path: "/teko-ev" },
      { title: "TARA EV Golf Carts", path: "/tara-ev" },
      { title: "ICON Golf Carts", path: "/icon" },
      { title: "EPIC Golf Carts", path: "/epic" },
      { title: "ATLAS Golf Carts", path: "/atlas" },
      { title: "CLUB CAR Golf Carts", path: "/club-car" },
      { title: "ROYAL Golf Carts", path: "/royal" },
      { title: "CUSHMAN Golf Carts", path: "/cushman" },
      { title: "COLEMAN Golf Carts", path: "/coleman" },
      { title: "COLUMBIA Golf Carts", path: "/columbia" },
      { title: "STAR Golf Carts", path: "/star" },
      { title: "EZGO Golf Carts", path: "/ezgo" },
      { title: "TOMBERLINE Golf Carts", path: "/tomberline" },
      { title: "YAMAHA Golf Carts", path: "/yamaha" },
      { title: "BINTELLI Golf Carts", path: "/bintelli" },
      { title: "CRICKET Golf Carts", path: "/cricket" },
    ],
  },
  {
    title: "Dealership Locations",
    path: "/location",
    children: DEALERSHIPS.map(d => ({
      title: d.name.replace("TIGON USA – ", ""),
      path: `/${d.slug}`,
    })),
  },
  {
    title: "Policies",
    path: null,
    children: [
      { title: "Terms & Conditions", path: "/policy/terms-and-conditions" },
      { title: "Privacy Policy", path: "/policy/privacy-policy" },
      { title: "Return Policy", path: "/policy/return-policy" },
      { title: "Delivery Policy", path: "/policy/delivery-policy" },
      { title: "Rental Policy", path: "/policy/rental-policy" },
      { title: "Storage Policy", path: "/policy/storage-policy" },
      { title: "Publishing Policy", path: "/policy/publishing-policy" },
      { title: "Feedback Policy", path: "/policy/feedback-policy" },
      { title: "Corrections Policy", path: "/policy/corrections-policy" },
      { title: "Diversity Policy", path: "/policy/diversity-policy" },
      { title: "Ethics Policy", path: "/policy/ethics-policy" },
      { title: "Staffing Report", path: "/policy/staffing-report" },
    ],
  },
  { title: "Sitemap", path: "/sitemap" },
];

const BRAND_MODELS = [
  {
    brand: "DENAGO", slug: "denago",
    models: [
      { name: "DENAGO CITY", slug: "ev-city" },
      { name: "DENAGO NOMAD", slug: "ev-nomad" },
      { name: "DENAGO NOMAD XL", slug: "ev-nomad-xl" },
      { name: "DENAGO ROVER XL", slug: "ev-rover-xl" },
      { name: "DENAGO ROVER XL6", slug: "ev-rover-xl6" },
      { name: "DENAGO ROVER XXL", slug: "ev-rover-xxl" },
    ],
  },
  {
    brand: "EVOLUTION", slug: "evolution",
    models: [
      { name: "CLASSIC 2 PLUS", slug: "classic-2-plus" },
      { name: "CLASSIC 2 PRO", slug: "classic-2-pro" },
      { name: "CLASSIC 4 PLUS", slug: "classic-4-plus" },
      { name: "CLASSIC 4 PRO", slug: "classic-4-pro" },
      { name: "D3", slug: "d3" },
      { name: "D3 LIFTED", slug: "d3-lifted" },
      { name: "D5 MAVERICK 2+2", slug: "d5-maverick-22" },
      { name: "D5 MAVERICK 2+2 PLUS", slug: "d5-maverick-22-plus" },
      { name: "D5 MAVERICK 4", slug: "d5-maverick-4" },
      { name: "D5 MAVERICK 4 PLUS", slug: "d5-maverick-4-plus" },
      { name: "D5 MAVERICK 4+2 PLUS", slug: "d5-maverick-42-plus" },
      { name: "D5 MAVERICK 6", slug: "d5-maverick-6" },
      { name: "D5 MAVERICK 6 PLUS", slug: "d5-maverick-6-plus" },
      { name: "D5 RANGER 2+2", slug: "d5-ranger-22" },
      { name: "D5 RANGER 2+2 PLUS", slug: "d5-ranger-22-plus" },
      { name: "D5 RANGER 4", slug: "d5-ranger-4" },
      { name: "D5 RANGER 4 PLUS", slug: "d5-ranger-4-plus" },
      { name: "D5 RANGER 4+2 PLUS", slug: "d5-ranger-42-plus" },
      { name: "D5 RANGER 6", slug: "d5-ranger-6" },
      { name: "D5 RANGER 6 PLUS", slug: "d5-ranger-6-plus" },
      { name: "CARRIER 6 PLUS", slug: "carrier-6-plus" },
      { name: "CARRIER 8 PLUS", slug: "carrier-8-plus" },
      { name: "D-MAX GT4", slug: "d6-max-gt4" },
      { name: "D-MAX GT6", slug: "d6-max-gt6" },
      { name: "D-MAX XT4", slug: "d6-max-xt4" },
      { name: "D-MAX XT6", slug: "d6-max-xt6" },
      { name: "FORESTER 4 PLUS", slug: "forester-4-plus" },
      { name: "FORESTER 6 PLUS", slug: "forester-6-plus" },
      { name: "TURFMAN 200", slug: "turfman-200" },
      { name: "TURFMAN 800", slug: "turfman-800" },
      { name: "TURFMAN 1000", slug: "turfman-1000" },
    ],
  },
  {
    brand: "SWIFT EV", slug: "swift-ev",
    models: [
      { name: "MACH 4", slug: "mach-4" },
      { name: "MACH 4E", slug: "mach-4e" },
      { name: "MACH 6", slug: "mach-6" },
      { name: "MACH 6E", slug: "mach-6e" },
    ],
  },
  {
    brand: "TEKO EV", slug: "teko-ev",
    models: [
      { name: "TURBOLITE", slug: "turbolite" },
      { name: "TURBO", slug: "turbo" },
      { name: "TROPHY", slug: "trophy" },
      { name: "TROPHY PLUS", slug: "trophy-plus" },
      { name: "TRIUMPH", slug: "triumph" },
    ],
  },
  {
    brand: "TARA EV", slug: "tara-ev",
    models: [
      { name: "SPIRIT AIR", slug: "spirit-air" },
      { name: "SPIRIT PLUS", slug: "spirit-plus" },
      { name: "ROADSTER 2", slug: "roadster-2" },
      { name: "ROADSTER 2+2", slug: "roadster-2-plus-2" },
      { name: "EXPLORER 2+2", slug: "explorer-2-plus-2" },
    ],
  },
];

// State abbreviation → municipality file code
const STATE_MUNI_CODE: Record<string, string> = {
  AK:"ak",AL:"al",AR:"ar",AZ:"az",CA:"ca",CO:"co",CT:"ct",DC:"dc",DE:"de",
  FL:"fl",GA:"ga",HI:"hi",IA:"ia",ID:"id",IL:"il",IN:"in",KS:"ks",LA:"la",
  MA:"ma",MD:"md",ME:"me",MI:"mi",MN:"mn",MO:"mo",MS:"ms",MT:"mt",NC:"nc",
  ND:"nd",NE:"ne",NH:"nh",NJ:"nj",NM:"nm",NV:"nv",NY:"ny",OH:"oh",OK:"ok",
  OR:"or",PA:"pa",PR:"pr",RI:"ri",SC:"sc",SD:"sd",TN:"tn",TX:"tx",UT:"ut",
  VA:"va",VT:"vt",WA:"wa",WI:"wi",WV:"wv",WY:"wy",
};

interface MuniEntry { county: string; countySlug: string; name: string; slug: string; }

// ─────────────────────────────────────────────
// Link helpers
// ─────────────────────────────────────────────

function SL({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="hover:underline hover:text-primary transition-colors">
      {children}
    </Link>
  );
}

// ─────────────────────────────────────────────
// Pages column — recursive bullet tree
// ─────────────────────────────────────────────

interface PageNode { title: string; path: string | null; children?: PageNode[]; }

function PageItem({ node }: { node: PageNode }) {
  return (
    <li>
      {node.path
        ? <SL to={node.path}>{node.title}</SL>
        : <span className="font-medium">{node.title}</span>}
      {node.children && node.children.length > 0 && (
        <ul className="mt-0.5 ml-4 space-y-0.5 list-disc list-inside">
          {node.children.map(c => <PageItem key={`${c.path}-${c.title}`} node={c} />)}
        </ul>
      )}
    </li>
  );
}

// ─────────────────────────────────────────────
// County row — expands to load towns on demand
// ─────────────────────────────────────────────

function CountyRow({
  county, stateSlug, stateAbbr, muniData, onLoad, loading,
}: {
  county: CountyData;
  stateSlug: string;
  stateAbbr: string;
  muniData: MuniEntry[] | null;
  onLoad: () => void;
  loading: boolean;
}) {
  const [open, setOpen] = useState(false);

  const towns = useMemo(
    () => (muniData ?? []).filter(m => m.countySlug === county.sl),
    [muniData, county.sl]
  );

  function handleToggle() {
    if (!open && muniData === null) onLoad();
    setOpen(o => !o);
  }

  const hasTowns = STATE_MUNI_CODE[stateAbbr] !== undefined;

  return (
    <li>
      <span className="inline-flex items-center gap-1">
        {hasTowns && (
          <button
            onClick={handleToggle}
            className="text-muted-foreground hover:text-primary transition-colors"
            title={open ? "Collapse towns" : "Expand towns"}
          >
            {open
              ? <ChevronDown className="w-3 h-3" />
              : <ChevronRight className="w-3 h-3" />}
          </button>
        )}
        <SL to={`/${stateSlug}/${county.sl}`}>
          {county.n} County
        </SL>
        <span className="text-muted-foreground text-xs">
          {hasTowns && towns.length > 0 && `(${towns.length})`}
        </span>
      </span>
      {open && (
        <ul className="ml-5 mt-0.5 space-y-0.5 list-disc list-inside">
          {loading && (
            <li className="text-muted-foreground text-xs">Loading towns…</li>
          )}
          {!loading && towns.length === 0 && muniData !== null && (
            <li className="text-muted-foreground text-xs">No town data</li>
          )}
          {towns.map(t => (
            <li key={t.slug}>
              <SL to={`/${stateSlug}/${county.sl}/${t.slug}`}>{t.name}</SL>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

// ─────────────────────────────────────────────
// State row — expands to show counties
// ─────────────────────────────────────────────

function StateRow({
  state, countiesByAbbr,
}: {
  state: { slug: string; name: string; abbreviation: string };
  countiesByAbbr: Record<string, CountyData[]>;
}) {
  const [open, setOpen] = useState(false);
  const [muniData, setMuniData] = useState<MuniEntry[] | null>(null);
  const [loading, setLoading] = useState(false);

  const counties = countiesByAbbr[state.abbreviation] ?? [];

  const loadMuni = useCallback(async () => {
    if (muniData !== null || loading) return;
    const code = STATE_MUNI_CODE[state.abbreviation];
    if (!code) { setMuniData([]); return; }
    setLoading(true);
    try {
      const mod = await import(`../data/${code}-municipalities.ts`);
      const key = `${state.abbreviation}_MUNICIPALITIES`;
      setMuniData(mod[key] ?? []);
    } catch {
      setMuniData([]);
    } finally {
      setLoading(false);
    }
  }, [state.abbreviation, muniData, loading]);

  return (
    <li>
      <span className="inline-flex items-center gap-1">
        <button
          onClick={() => setOpen(o => !o)}
          className="text-muted-foreground hover:text-primary transition-colors"
        >
          {open
            ? <ChevronDown className="w-3 h-3" />
            : <ChevronRight className="w-3 h-3" />}
        </button>
        <SL to={`/${state.slug}`}>Golf Carts in {state.name}</SL>
        <span className="text-muted-foreground text-xs">({counties.length})</span>
      </span>
      {open && counties.length > 0 && (
        <ul className="ml-5 mt-0.5 space-y-0.5 list-disc list-inside">
          {counties.map(county => (
            <CountyRow
              key={`${county.s}-${county.sl}`}
              county={county}
              stateSlug={state.slug}
              stateAbbr={state.abbreviation}
              muniData={muniData}
              onLoad={loadMuni}
              loading={loading}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

// ─────────────────────────────────────────────
// Main sitemap page
// ─────────────────────────────────────────────

export default function SitemapPage() {
  const { data, isLoading } = useQuery<{
    inventory: { slug: string; name: string }[];
    categories: { name: string; slug: string }[];
    tags: { name: string; slug: string }[];
  }>({
    queryKey: ["/api/sitemap-page"],
    staleTime: 30 * 60 * 1000,
  });

  const inventory = data?.inventory ?? [];
  const categories = data?.categories ?? [];
  const tags = data?.tags ?? [];

  const countiesByAbbr = useMemo<Record<string, CountyData[]>>(() => {
    const map: Record<string, CountyData[]> = {};
    for (const c of COUNTIES) (map[c.s] ??= []).push(c);
    return map;
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-8 text-foreground">Sitemap</h1>

        {/* ── Top 4-column grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 items-start">

          {/* Column 1: Pages */}
          <div>
            <h2 className="text-xl font-bold text-primary mb-4 pb-2 border-b border-border">Pages</h2>
            <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
              {PAGES_HIERARCHY.map(node => (
                <PageItem key={`${node.path ?? ""}-${node.title}`} node={node} />
              ))}
            </ul>
          </div>

          {/* Column 2: Golf Cart Inventory */}
          <div>
            <h2 className="text-xl font-bold text-primary mb-4 pb-2 border-b border-border">
              Golf Cart Inventory
            </h2>
            {isLoading ? (
              <ul className="space-y-1 text-sm list-disc list-inside">
                {Array.from({ length: 20 }).map((_, i) => (
                  <li key={i}>
                    <span className="inline-block h-3 w-48 bg-muted rounded animate-pulse" />
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
                {inventory.map(item => (
                  <li key={item.slug}>
                    <SL to={`/golfcart/${item.slug}`}>{item.name}</SL>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Column 3: Brand Model Pages */}
          <div>
            <h2 className="text-xl font-bold text-primary mb-4 pb-2 border-b border-border">
              Brand Model Pages
            </h2>
            <div className="space-y-4 text-sm text-foreground/90">
              {BRAND_MODELS.map(b => (
                <div key={b.slug}>
                  <p className="font-semibold mb-1">
                    <SL to={`/${b.slug}`}>{b.brand}®</SL>
                  </p>
                  <ul className="ml-4 space-y-0.5 list-disc list-inside">
                    {b.models.map(m => (
                      <li key={m.slug}>
                        <SL to={`/${b.slug}/${m.slug}`}>{b.brand}® {m.name}</SL>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {categories.length > 0 && (
              <>
                <h2 className="text-xl font-bold text-primary mt-8 mb-4 pb-2 border-b border-border">
                  Product Categories
                </h2>
                <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
                  {categories.map(cat => (
                    <li key={cat.slug}>
                      <SL to={`/category/${cat.slug}`}>{cat.name}</SL>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {/* Column 4: Tags, Policies, XML */}
          <div>
            {tags.length > 0 ? (
              <>
                <h2 className="text-xl font-bold text-primary mb-4 pb-2 border-b border-border">
                  Product Tags
                </h2>
                <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
                  {tags.map(tag => (
                    <li key={tag.slug}>
                      <SL to={`/tag/${tag.slug}`}>{tag.name}</SL>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <h2 className="text-xl font-bold text-primary mb-4 pb-2 border-b border-border">
                  Product Tags
                </h2>
                <ul className="space-y-1 text-sm list-disc list-inside text-muted-foreground">
                  {["$7,950","0% Financing","2 Passenger","2+2 Seater","4 Passenger",
                    "6 Passenger","Electric Vehicle","Gas Golf Cart","Street Legal",
                    "LSV","NEV","Lifted Golf Cart","Utility Golf Cart","Custom Golf Cart"
                  ].map(t => <li key={t}>{t}</li>)}
                </ul>
              </>
            )}

            <h2 className="text-xl font-bold text-primary mt-8 mb-4 pb-2 border-b border-border">
              Policy Pages
            </h2>
            <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
              {[
                ["Terms & Conditions", "/policy/terms-and-conditions"],
                ["Privacy Policy", "/policy/privacy-policy"],
                ["Return Policy", "/policy/return-policy"],
                ["Delivery Policy", "/policy/delivery-policy"],
                ["Rental Policy", "/policy/rental-policy"],
                ["Storage Policy", "/policy/storage-policy"],
                ["Publishing Policy", "/policy/publishing-policy"],
                ["Feedback Policy", "/policy/feedback-policy"],
                ["Corrections Policy", "/policy/corrections-policy"],
                ["Diversity Policy", "/policy/diversity-policy"],
                ["Ethics Policy", "/policy/ethics-policy"],
                ["Staffing Report", "/policy/staffing-report"],
              ].map(([label, path]) => (
                <li key={path}><SL to={path}>{label}</SL></li>
              ))}
            </ul>

            <h2 className="text-xl font-bold text-primary mt-8 mb-4 pb-2 border-b border-border">
              XML Sitemaps
            </h2>
            <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
              {[
                ["Sitemap Index", "/sitemap_index.xml"],
                ["Inventory Sitemap", "/inventory-sitemap.xml"],
                ["Pages Sitemap", "/pages-sitemap.xml"],
                ["Brand Sitemap", "/brand-sitemap.xml"],
                ["Models Sitemap", "/models-sitemap.xml"],
                ["States Sitemap", "/states-sitemap.xml"],
                ["Organization Sitemap", "/organization-sitemap.xml"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="hover:underline hover:text-primary transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── State / County / Town section ── */}
        <div className="mt-12">
          <h2 className="text-xl font-bold text-primary mb-4 pb-2 border-b border-border">
            State, County &amp; Municipality Pages
          </h2>
          <p className="text-xs text-muted-foreground mb-5">
            {ALL_STATES.length} state pages · {COUNTIES.length.toLocaleString()} county pages ·
            22,000+ municipality pages.
            Click <ChevronRight className="inline w-3 h-3" /> next to a state to reveal its counties,
            then <ChevronRight className="inline w-3 h-3" /> next to a county to load its town pages.
          </p>
          <ul className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-x-8 space-y-0.5 text-sm text-foreground/90 [column-fill:_balance]">
            {ALL_STATES.map(state => (
              <StateRow
                key={state.slug}
                state={state}
                countiesByAbbr={countiesByAbbr}
              />
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
