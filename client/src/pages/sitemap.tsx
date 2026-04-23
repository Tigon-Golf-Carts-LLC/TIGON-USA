import { useState, useMemo, useCallback } from "react";
import { Link } from "wouter";
import {
  ChevronDown, ChevronRight, Search, Globe, Car,
  MapPin, FileText, Building2, Map, Layers
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ALL_STATES } from "@/data/states";
import { COUNTIES, type CountyData } from "@/data/counties";

// ─────────────────────────────────────────────
// Static page data
// ─────────────────────────────────────────────

const MAIN_PAGES = [
  { title: "Home", path: "/" },
  { title: "Inventory – All Carts", path: "/inventory" },
  { title: "Inventory – New Carts", path: "/inventory/new" },
  { title: "Inventory – Used Carts", path: "/inventory/used" },
  { title: "Financing", path: "/financing" },
  { title: "All Locations", path: "/location" },
];

const BRANDS = [
  {
    slug: "denago", name: "DENAGO",
    models: [
      { slug: "ev-city", name: "DENAGO CITY" },
      { slug: "ev-nomad", name: "DENAGO NOMAD" },
      { slug: "ev-nomad-xl", name: "DENAGO NOMAD XL" },
      { slug: "ev-rover-xl", name: "DENAGO ROVER XL" },
      { slug: "ev-rover-xl6", name: "DENAGO ROVER XL6" },
      { slug: "ev-rover-xxl", name: "DENAGO ROVER XXL" },
    ],
  },
  {
    slug: "evolution", name: "EVOLUTION",
    models: [
      { slug: "classic-2-plus", name: "CLASSIC 2 PLUS" },
      { slug: "classic-2-pro", name: "CLASSIC 2 PRO" },
      { slug: "classic-4-plus", name: "CLASSIC 4 PLUS" },
      { slug: "classic-4-pro", name: "CLASSIC 4 PRO" },
      { slug: "d3", name: "D3" },
      { slug: "d3-lifted", name: "D3 LIFTED" },
      { slug: "d5-maverick-22", name: "D5 MAVERICK 2+2" },
      { slug: "d5-maverick-22-plus", name: "D5 MAVERICK 2+2 PLUS" },
      { slug: "d5-maverick-4", name: "D5 MAVERICK 4" },
      { slug: "d5-maverick-4-plus", name: "D5 MAVERICK 4 PLUS" },
      { slug: "d5-maverick-42-plus", name: "D5 MAVERICK 4+2 PLUS" },
      { slug: "d5-maverick-6", name: "D5 MAVERICK 6" },
      { slug: "d5-maverick-6-plus", name: "D5 MAVERICK 6 PLUS" },
      { slug: "d5-ranger-22", name: "D5 RANGER 2+2" },
      { slug: "d5-ranger-22-plus", name: "D5 RANGER 2+2 PLUS" },
      { slug: "d5-ranger-4", name: "D5 RANGER 4" },
      { slug: "d5-ranger-4-plus", name: "D5 RANGER 4 PLUS" },
      { slug: "d5-ranger-42-plus", name: "D5 RANGER 4+2 PLUS" },
      { slug: "d5-ranger-6", name: "D5 RANGER 6" },
      { slug: "d5-ranger-6-plus", name: "D5 RANGER 6 PLUS" },
      { slug: "carrier-6-plus", name: "CARRIER 6 PLUS" },
      { slug: "carrier-8-plus", name: "CARRIER 8 PLUS" },
      { slug: "d6-max-gt4", name: "D-MAX GT4" },
      { slug: "d6-max-gt6", name: "D-MAX GT6" },
      { slug: "d6-max-xt4", name: "D-MAX XT4" },
      { slug: "d6-max-xt6", name: "D-MAX XT6" },
      { slug: "forester-4-plus", name: "FORESTER 4 PLUS" },
      { slug: "forester-6-plus", name: "FORESTER 6 PLUS" },
      { slug: "turfman-200", name: "TURFMAN 200" },
      { slug: "turfman-800", name: "TURFMAN 800" },
      { slug: "turfman-1000", name: "TURFMAN 1000" },
    ],
  },
  {
    slug: "swift-ev", name: "SWIFT EV",
    models: [
      { slug: "mach-4", name: "MACH 4" },
      { slug: "mach-4e", name: "MACH 4E" },
      { slug: "mach-6", name: "MACH 6" },
      { slug: "mach-6e", name: "MACH 6E" },
    ],
  },
  {
    slug: "teko-ev", name: "TEKO EV",
    models: [
      { slug: "turbolite", name: "TURBOLITE" },
      { slug: "turbo", name: "TURBO" },
      { slug: "trophy", name: "TROPHY" },
      { slug: "trophy-plus", name: "TROPHY PLUS" },
      { slug: "triumph", name: "TRIUMPH" },
    ],
  },
  {
    slug: "tara-ev", name: "TARA EV",
    models: [
      { slug: "spirit-air", name: "SPIRIT AIR" },
      { slug: "spirit-plus", name: "SPIRIT PLUS" },
      { slug: "roadster-2", name: "ROADSTER 2" },
      { slug: "roadster-2-plus-2", name: "ROADSTER 2+2" },
      { slug: "explorer-2-plus-2", name: "EXPLORER 2+2" },
    ],
  },
  { slug: "icon", name: "ICON", models: [] },
  { slug: "epic", name: "EPIC", models: [] },
  { slug: "atlas", name: "ATLAS", models: [] },
  { slug: "club-car", name: "CLUB CAR", models: [] },
  { slug: "royal", name: "ROYAL", models: [] },
  { slug: "cushman", name: "CUSHMAN", models: [] },
  { slug: "coleman", name: "COLEMAN", models: [] },
  { slug: "columbia", name: "COLUMBIA", models: [] },
  { slug: "star", name: "STAR", models: [] },
  { slug: "ezgo", name: "EZGO", models: [] },
  { slug: "tomberline", name: "TOMBERLINE", models: [] },
  { slug: "yamaha", name: "YAMAHA", models: [] },
  { slug: "bintelli", name: "BINTELLI", models: [] },
  { slug: "cricket", name: "CRICKET", models: [] },
];

const DEALERSHIPS = [
  { slug: "hatfield", name: "TIGON USA – Hatfield, PA" },
  { slug: "ocean-view", name: "TIGON USA – Ocean View, NJ" },
  { slug: "long-pond", name: "TIGON USA – Long Pond, PA" },
  { slug: "pocono", name: "TIGON USA – Pocono Pines, PA" },
  { slug: "dover", name: "TIGON USA – Dover, DE" },
  { slug: "scranton-wilkes-barre", name: "TIGON USA – Scranton / Wilkes-Barre, PA" },
  { slug: "raleigh", name: "TIGON USA – Raleigh, NC" },
  { slug: "south-bend", name: "TIGON USA – South Bend, IN" },
  { slug: "gloucester-point", name: "TIGON USA – Gloucester Point, VA" },
  { slug: "bayville", name: "TIGON USA – Bayville, NJ" },
  { slug: "waretown", name: "TIGON USA – Waretown, NJ" },
  { slug: "orangeburg", name: "TIGON USA – Orangeburg, SC" },
  { slug: "swanton", name: "TIGON USA – Swanton, OH" },
  { slug: "lecanto", name: "TIGON USA – Lecanto, FL" },
  { slug: "rio-grande", name: "TIGON USA – Rio Grande, NJ" },
];

const POLICIES = [
  { slug: "terms-and-conditions", title: "Terms & Conditions" },
  { slug: "return-policy", title: "Return Policy" },
  { slug: "privacy-policy", title: "Privacy Policy" },
  { slug: "delivery-policy", title: "Delivery Policy" },
  { slug: "rental-policy", title: "Rental Policy" },
  { slug: "storage-policy", title: "Storage Policy" },
  { slug: "publishing-policy", title: "Publishing Policy" },
  { slug: "feedback-policy", title: "Feedback Policy" },
  { slug: "corrections-policy", title: "Corrections Policy" },
  { slug: "diversity-policy", title: "Diversity Policy" },
  { slug: "ethics-policy", title: "Ethics Policy" },
  { slug: "staffing-report", title: "Staffing Report" },
];

const STATE_MUNI_CODE: Record<string, string> = {
  AK:"ak",AL:"al",AR:"ar",AZ:"az",CA:"ca",CO:"co",CT:"ct",DC:"dc",DE:"de",
  FL:"fl",GA:"ga",HI:"hi",IA:"ia",ID:"id",IL:"il",IN:"in",KS:"ks",LA:"la",
  MA:"ma",MD:"md",ME:"me",MI:"mi",MN:"mn",MO:"mo",MS:"ms",MT:"mt",NC:"nc",
  ND:"nd",NE:"ne",NH:"nh",NJ:"nj",NM:"nm",NV:"nv",NY:"ny",OH:"oh",OK:"ok",
  OR:"or",PA:"pa",PR:"pr",RI:"ri",SC:"sc",SD:"sd",TN:"tn",TX:"tx",UT:"ut",
  VA:"va",VT:"vt",WA:"wa",WI:"wi",WV:"wv",WY:"wy",
};

interface MuniEntry {
  county: string;
  countySlug: string;
  name: string;
  slug: string;
}

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

function SitemapLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="text-primary hover:text-primary/80 hover:underline transition-colors text-sm"
    >
      {children}
    </Link>
  );
}

function ToggleRow({
  open, onToggle, label, badge, indent = 0,
}: {
  open: boolean;
  onToggle: () => void;
  label: React.ReactNode;
  badge?: string | number;
  indent?: number;
}) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-1.5 w-full text-left group py-0.5"
      style={{ paddingLeft: indent * 16 }}
    >
      {open
        ? <ChevronDown className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
        : <ChevronRight className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />}
      <span className="text-sm font-medium group-hover:text-primary transition-colors">{label}</span>
      {badge !== undefined && (
        <span className="ml-1 text-xs text-muted-foreground">({badge})</span>
      )}
    </button>
  );
}

function SectionHeader({
  icon: Icon, title, count, open, onToggle,
}: {
  icon: React.ElementType;
  title: string;
  count?: number;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-2 w-full text-left py-2 group"
    >
      {open
        ? <ChevronDown className="w-4 h-4 text-muted-foreground" />
        : <ChevronRight className="w-4 h-4 text-muted-foreground" />}
      <Icon className="w-4 h-4 text-primary" />
      <span className="font-semibold text-base group-hover:text-primary transition-colors">{title}</span>
      {count !== undefined && (
        <Badge variant="secondary" className="ml-1 text-xs">{count.toLocaleString()}</Badge>
      )}
    </button>
  );
}

// ─────────────────────────────────────────────
// County + Town sub-tree
// ─────────────────────────────────────────────

function CountyTree({
  county, stateSlug, muniByCounty, loadingMuni, onLoadMuni, q,
}: {
  county: CountyData;
  stateSlug: string;
  muniByCounty: Record<string, MuniEntry[]>;
  loadingMuni: boolean;
  onLoadMuni: () => void;
  q: string;
}) {
  const [open, setOpen] = useState(false);
  const towns = muniByCounty[county.sl] ?? [];
  const filteredTowns = q
    ? towns.filter(t => t.name.toLowerCase().includes(q))
    : towns;

  function handleToggle() {
    if (!open && towns.length === 0) onLoadMuni();
    setOpen(o => !o);
  }

  const countyMatchesQ = !q || county.n.toLowerCase().includes(q);
  const hasTownMatch = q ? filteredTowns.length > 0 : true;
  if (q && !countyMatchesQ && !hasTownMatch) return null;

  return (
    <div>
      <div className="flex items-center gap-2 py-0.5" style={{ paddingLeft: 16 }}>
        <button onClick={handleToggle} className="flex items-center gap-1 group">
          {open
            ? <ChevronDown className="w-3 h-3 text-muted-foreground flex-shrink-0" />
            : <ChevronRight className="w-3 h-3 text-muted-foreground flex-shrink-0" />}
        </button>
        <SitemapLink to={`/${stateSlug}/${county.sl}`}>
          {county.n} County
        </SitemapLink>
      </div>
      {open && (
        <div className="ml-8">
          {loadingMuni && (
            <p className="text-xs text-muted-foreground py-1">Loading towns…</p>
          )}
          {!loadingMuni && towns.length === 0 && (
            <p className="text-xs text-muted-foreground py-1">No municipality data</p>
          )}
          {filteredTowns.map(t => (
            <div key={t.slug} className="py-0.5">
              <SitemapLink to={`/${stateSlug}/${county.sl}/${t.slug}`}>
                {t.name}
              </SitemapLink>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// State tree
// ─────────────────────────────────────────────

function StateTree({
  state, countiesByAbbr, q,
}: {
  state: { slug: string; name: string; abbreviation: string };
  countiesByAbbr: Record<string, CountyData[]>;
  q: string;
}) {
  const [open, setOpen] = useState(false);
  const [muniData, setMuniData] = useState<MuniEntry[]>([]);
  const [loadingMuni, setLoadingMuni] = useState(false);
  const [muniLoaded, setMuniLoaded] = useState(false);

  const stateCounties = countiesByAbbr[state.abbreviation] ?? [];

  const muniByCounty = useMemo<Record<string, MuniEntry[]>>(() => {
    const map: Record<string, MuniEntry[]> = {};
    for (const m of muniData) {
      (map[m.countySlug] ??= []).push(m);
    }
    return map;
  }, [muniData]);

  const loadMunicipalities = useCallback(async () => {
    if (muniLoaded || loadingMuni) return;
    const code = STATE_MUNI_CODE[state.abbreviation];
    if (!code) { setMuniLoaded(true); return; }
    setLoadingMuni(true);
    try {
      const mod = await import(`../data/${code}-municipalities.ts`);
      const key = `${state.abbreviation}_MUNICIPALITIES`;
      setMuniData(mod[key] ?? []);
    } catch {
      // no file for this state
    } finally {
      setLoadingMuni(false);
      setMuniLoaded(true);
    }
  }, [state.abbreviation, muniLoaded, loadingMuni]);

  const stateMatchesQ = !q || state.name.toLowerCase().includes(q);
  const countyMatches = stateCounties.filter(c =>
    !q || c.n.toLowerCase().includes(q)
  );
  if (q && !stateMatchesQ && countyMatches.length === 0) return null;

  const displayCounties = q ? countyMatches : stateCounties;

  return (
    <div className="border-b border-border/40 last:border-0">
      <div className="flex items-center gap-2 py-1" style={{ paddingLeft: 0 }}>
        <button
          onClick={() => { setOpen(o => !o); if (!open) loadMunicipalities(); }}
          className="flex items-center gap-1 group"
        >
          {open
            ? <ChevronDown className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
            : <ChevronRight className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />}
        </button>
        <SitemapLink to={`/${state.slug}`}>
          {state.name}
        </SitemapLink>
        <span className="text-xs text-muted-foreground">
          ({stateCounties.length} {stateCounties.length === 1 ? "county" : "counties"})
        </span>
      </div>
      {(open || (q && countyMatches.length > 0)) && (
        <div className="ml-2 mb-1">
          {displayCounties.map(county => (
            <CountyTree
              key={`${county.s}-${county.sl}`}
              county={county}
              stateSlug={state.slug}
              muniByCounty={muniByCounty}
              loadingMuni={loadingMuni}
              onLoadMuni={loadMunicipalities}
              q={q}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// Main sitemap page
// ─────────────────────────────────────────────

export default function SitemapPage() {
  const [search, setSearch] = useState("");
  const [sections, setSections] = useState({
    main: true,
    brands: true,
    dealerships: true,
    states: true,
    policies: true,
  });

  const q = search.toLowerCase().trim();

  function toggleSection(key: keyof typeof sections) {
    setSections(prev => ({ ...prev, [key]: !prev[key] }));
  }

  const countiesByAbbr = useMemo<Record<string, CountyData[]>>(() => {
    const map: Record<string, CountyData[]> = {};
    for (const c of COUNTIES) {
      (map[c.s] ??= []).push(c);
    }
    return map;
  }, []);

  const filteredMain = useMemo(
    () => q ? MAIN_PAGES.filter(p => p.title.toLowerCase().includes(q)) : MAIN_PAGES,
    [q]
  );

  const filteredBrands = useMemo(
    () => BRANDS.map(b => ({
      ...b,
      models: b.models.filter(m => !q || m.name.toLowerCase().includes(q) || b.name.toLowerCase().includes(q)),
    })).filter(b => !q || b.name.toLowerCase().includes(q) || b.models.length > 0),
    [q]
  );

  const filteredDealerships = useMemo(
    () => q ? DEALERSHIPS.filter(d => d.name.toLowerCase().includes(q)) : DEALERSHIPS,
    [q]
  );

  const filteredPolicies = useMemo(
    () => q ? POLICIES.filter(p => p.title.toLowerCase().includes(q)) : POLICIES,
    [q]
  );

  const filteredStates = useMemo(
    () => ALL_STATES.filter(s =>
      !q ||
      s.name.toLowerCase().includes(q) ||
      (countiesByAbbr[s.abbreviation] ?? []).some(c => c.n.toLowerCase().includes(q))
    ),
    [q, countiesByAbbr]
  );

  const totalPages = useMemo(() => {
    const staticCount = MAIN_PAGES.length
      + BRANDS.reduce((a, b) => a + 1 + b.models.length, 0)
      + DEALERSHIPS.length
      + POLICIES.length;
    const stateCount = ALL_STATES.length;
    const countyCount = COUNTIES.length;
    return staticCount + stateCount + countyCount;
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-2">
            <Layers className="w-6 h-6 text-primary" />
            <h1 className="text-3xl font-bold">Website Sitemap</h1>
          </div>
          <p className="text-muted-foreground text-sm mb-5">
            Complete hierarchy of all pages on TIGON USA — {totalPages.toLocaleString()}+ indexed pages
            spanning inventory, brands, dealership locations, states, counties, and municipalities.
          </p>
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search pages…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9"
              data-testid="input-sitemap-search"
            />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-2">

        {/* ── Main Pages ── */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="px-4 py-1 border-b border-border/50">
            <SectionHeader
              icon={Globe} title="Main Pages" count={MAIN_PAGES.length}
              open={sections.main} onToggle={() => toggleSection("main")}
            />
          </div>
          {sections.main && (
            <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-6">
              {filteredMain.map(p => (
                <div key={p.path} className="flex items-start gap-2">
                  <span className="text-muted-foreground text-xs mt-0.5 font-mono shrink-0">{p.path}</span>
                  <SitemapLink to={p.path}>{p.title}</SitemapLink>
                </div>
              ))}
              {filteredMain.length === 0 && (
                <p className="text-sm text-muted-foreground col-span-2">No matches</p>
              )}
            </div>
          )}
        </div>

        {/* ── Brands & Models ── */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="px-4 py-1 border-b border-border/50">
            <SectionHeader
              icon={Car}
              title="Brands & Models"
              count={BRANDS.reduce((a, b) => a + 1 + b.models.length, 0)}
              open={sections.brands}
              onToggle={() => toggleSection("brands")}
            />
          </div>
          {sections.brands && (
            <div className="px-4 py-3 space-y-1">
              {filteredBrands.map(brand => (
                <BrandRow key={brand.slug} brand={brand} q={q} />
              ))}
              {filteredBrands.length === 0 && (
                <p className="text-sm text-muted-foreground">No matches</p>
              )}
            </div>
          )}
        </div>

        {/* ── Dealership Locations ── */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="px-4 py-1 border-b border-border/50">
            <SectionHeader
              icon={Building2} title="Dealership Locations" count={DEALERSHIPS.length}
              open={sections.dealerships} onToggle={() => toggleSection("dealerships")}
            />
          </div>
          {sections.dealerships && (
            <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-6">
              {filteredDealerships.map(d => (
                <div key={d.slug} className="flex items-start gap-2">
                  <span className="text-muted-foreground text-xs mt-0.5 font-mono shrink-0">/{d.slug}</span>
                  <SitemapLink to={`/${d.slug}`}>{d.name}</SitemapLink>
                </div>
              ))}
              {filteredDealerships.length === 0 && (
                <p className="text-sm text-muted-foreground col-span-2">No matches</p>
              )}
            </div>
          )}
        </div>

        {/* ── States / Counties / Towns ── */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="px-4 py-1 border-b border-border/50">
            <SectionHeader
              icon={Map}
              title="States, Counties & Municipalities"
              count={ALL_STATES.length + COUNTIES.length}
              open={sections.states}
              onToggle={() => toggleSection("states")}
            />
          </div>
          {sections.states && (
            <div className="px-4 py-3">
              <p className="text-xs text-muted-foreground mb-3">
                {ALL_STATES.length} state pages · {COUNTIES.length.toLocaleString()} county pages ·
                22,000+ municipality pages. Click any state to reveal counties;
                click a county to load its town pages.
              </p>
              <div className="space-y-0">
                {filteredStates.map(state => (
                  <StateTree
                    key={state.slug}
                    state={state}
                    countiesByAbbr={countiesByAbbr}
                    q={q}
                  />
                ))}
                {filteredStates.length === 0 && (
                  <p className="text-sm text-muted-foreground">No matches</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ── Policy Pages ── */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="px-4 py-1 border-b border-border/50">
            <SectionHeader
              icon={FileText} title="Policy Pages" count={POLICIES.length}
              open={sections.policies} onToggle={() => toggleSection("policies")}
            />
          </div>
          {sections.policies && (
            <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-6">
              {filteredPolicies.map(p => (
                <div key={p.slug} className="flex items-start gap-2">
                  <span className="text-muted-foreground text-xs mt-0.5 font-mono shrink-0">/policy/{p.slug}</span>
                  <SitemapLink to={`/policy/${p.slug}`}>{p.title}</SitemapLink>
                </div>
              ))}
              {filteredPolicies.length === 0 && (
                <p className="text-sm text-muted-foreground col-span-2">No matches</p>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Brand row with collapsible models
// ─────────────────────────────────────────────

function BrandRow({
  brand, q,
}: {
  brand: { slug: string; name: string; models: { slug: string; name: string }[] };
  q: string;
}) {
  const [open, setOpen] = useState(brand.models.length > 0 && q === "");

  const filteredModels = q
    ? brand.models.filter(m => m.name.toLowerCase().includes(q) || brand.name.toLowerCase().includes(q))
    : brand.models;

  return (
    <div>
      <div className="flex items-center gap-2 py-0.5">
        {brand.models.length > 0 ? (
          <button onClick={() => setOpen(o => !o)} className="flex items-center gap-1 group">
            {open
              ? <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
              : <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />}
          </button>
        ) : (
          <span className="w-3.5 h-3.5 inline-block" />
        )}
        <span className="text-muted-foreground text-xs font-mono shrink-0">/{brand.slug}</span>
        <SitemapLink to={`/${brand.slug}`}>{brand.name}</SitemapLink>
        {brand.models.length > 0 && (
          <span className="text-xs text-muted-foreground">({brand.models.length} models)</span>
        )}
        {brand.models.length === 0 && (
          <Badge variant="outline" className="text-xs py-0 h-4">Coming Soon</Badge>
        )}
      </div>
      {open && filteredModels.length > 0 && (
        <div className="ml-6 mt-0.5 grid grid-cols-1 sm:grid-cols-2 gap-y-0.5 gap-x-6 mb-1">
          {filteredModels.map(model => (
            <div key={model.slug} className="flex items-center gap-2 py-0.5">
              <span className="text-muted-foreground text-xs font-mono shrink-0">/{brand.slug}/{model.slug}</span>
              <SitemapLink to={`/${brand.slug}/${model.slug}`}>{model.name}</SitemapLink>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
