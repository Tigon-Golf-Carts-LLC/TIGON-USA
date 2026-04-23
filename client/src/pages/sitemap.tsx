import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ALL_STATES } from "@/data/states";
import { DEALERSHIPS } from "@/data/dealerships";

// ─────────────────────────────────────────────
// Static data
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
    children: DEALERSHIPS.map(d => ({ title: d.name.replace("TIGON USA – ", ""), path: `/${d.slug}` })),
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

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

function SitemapLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="hover:underline hover:text-primary transition-colors">
      {children}
    </Link>
  );
}

interface PageNode {
  title: string;
  path: string | null;
  children?: PageNode[];
}

function PageItem({ node, depth = 0 }: { node: PageNode; depth?: number }) {
  return (
    <li>
      {node.path ? (
        <SitemapLink to={node.path}>{node.title}</SitemapLink>
      ) : (
        <span className="font-medium">{node.title}</span>
      )}
      {node.children && node.children.length > 0 && (
        <ul className="mt-0.5 ml-4 space-y-0.5 list-disc list-inside">
          {node.children.map(child => (
            <PageItem key={child.path ?? child.title} node={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}

// ─────────────────────────────────────────────
// Main page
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

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-8 text-foreground">Sitemap</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 items-start">

          {/* ── Column 1: Pages ── */}
          <div>
            <h2 className="text-xl font-bold text-primary mb-4 pb-2 border-b border-border">
              Pages
            </h2>
            <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
              {PAGES_HIERARCHY.map(node => (
                <PageItem key={`${node.path ?? ""}-${node.title}`} node={node} />
              ))}
            </ul>

            <h2 className="text-xl font-bold text-primary mt-8 mb-4 pb-2 border-b border-border">
              State Pages
            </h2>
            <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
              {ALL_STATES.map(state => (
                <li key={state.slug}>
                  <SitemapLink to={`/${state.slug}`}>
                    Golf Carts in {state.name}
                  </SitemapLink>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 2: Golf Cart Inventory ── */}
          <div>
            <h2 className="text-xl font-bold text-primary mb-4 pb-2 border-b border-border">
              Golf Cart Inventory
            </h2>
            {isLoading ? (
              <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
                {Array.from({ length: 20 }).map((_, i) => (
                  <li key={i}>
                    <span className="inline-block h-3 w-48 bg-muted rounded animate-pulse" />
                  </li>
                ))}
              </ul>
            ) : inventory.length === 0 ? (
              <p className="text-sm text-muted-foreground">Loading inventory…</p>
            ) : (
              <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
                {inventory.map(item => (
                  <li key={item.slug}>
                    <SitemapLink to={`/golfcart/${item.slug}`}>
                      {item.name}
                    </SitemapLink>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* ── Column 3: Brand Model Pages ── */}
          <div>
            <h2 className="text-xl font-bold text-primary mb-4 pb-2 border-b border-border">
              Brand Model Pages
            </h2>
            <div className="space-y-4 text-sm text-foreground/90">
              {BRAND_MODELS.map(b => (
                <div key={b.slug}>
                  <p className="font-semibold mb-1">
                    <SitemapLink to={`/${b.slug}`}>{b.brand}®</SitemapLink>
                  </p>
                  <ul className="ml-4 space-y-0.5 list-disc list-inside">
                    {b.models.map(m => (
                      <li key={m.slug}>
                        <SitemapLink to={`/${b.slug}/${m.slug}`}>
                          {b.brand}® {m.name}
                        </SitemapLink>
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
                      <SitemapLink to={`/category/${cat.slug}`}>{cat.name}</SitemapLink>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {/* ── Column 4: Tags & Misc ── */}
          <div>
            {tags.length > 0 ? (
              <>
                <h2 className="text-xl font-bold text-primary mb-4 pb-2 border-b border-border">
                  Product Tags
                </h2>
                <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
                  {tags.map(tag => (
                    <li key={tag.slug}>
                      <SitemapLink to={`/tag/${tag.slug}`}>{tag.name}</SitemapLink>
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
                  <li>$7,950</li>
                  <li>0% Financing</li>
                  <li>2 Passenger</li>
                  <li>2+2 Seater</li>
                  <li>4 Passenger</li>
                  <li>6 Passenger</li>
                  <li>Electric Vehicle</li>
                  <li>Gas Golf Cart</li>
                  <li>Street Legal</li>
                  <li>LSV</li>
                  <li>NEV</li>
                  <li>Lifted Golf Cart</li>
                  <li>Utility Golf Cart</li>
                  <li>Custom Golf Cart</li>
                </ul>
              </>
            )}

            <h2 className="text-xl font-bold text-primary mt-8 mb-4 pb-2 border-b border-border">
              Policy Pages
            </h2>
            <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
              <li><SitemapLink to="/policy/terms-and-conditions">Terms &amp; Conditions</SitemapLink></li>
              <li><SitemapLink to="/policy/privacy-policy">Privacy Policy</SitemapLink></li>
              <li><SitemapLink to="/policy/return-policy">Return Policy</SitemapLink></li>
              <li><SitemapLink to="/policy/delivery-policy">Delivery Policy</SitemapLink></li>
              <li><SitemapLink to="/policy/rental-policy">Rental Policy</SitemapLink></li>
              <li><SitemapLink to="/policy/storage-policy">Storage Policy</SitemapLink></li>
              <li><SitemapLink to="/policy/publishing-policy">Publishing Policy</SitemapLink></li>
              <li><SitemapLink to="/policy/feedback-policy">Feedback Policy</SitemapLink></li>
              <li><SitemapLink to="/policy/corrections-policy">Corrections Policy</SitemapLink></li>
              <li><SitemapLink to="/policy/diversity-policy">Diversity Policy</SitemapLink></li>
              <li><SitemapLink to="/policy/ethics-policy">Ethics Policy</SitemapLink></li>
              <li><SitemapLink to="/policy/staffing-report">Staffing Report</SitemapLink></li>
            </ul>

            <h2 className="text-xl font-bold text-primary mt-8 mb-4 pb-2 border-b border-border">
              XML Sitemaps
            </h2>
            <ul className="space-y-1 text-sm list-disc list-inside text-foreground/90">
              <li><a href="/sitemap_index.xml" className="hover:underline hover:text-primary transition-colors">Sitemap Index</a></li>
              <li><a href="/inventory-sitemap.xml" className="hover:underline hover:text-primary transition-colors">Inventory Sitemap</a></li>
              <li><a href="/pages-sitemap.xml" className="hover:underline hover:text-primary transition-colors">Pages Sitemap</a></li>
              <li><a href="/brand-sitemap.xml" className="hover:underline hover:text-primary transition-colors">Brand Sitemap</a></li>
              <li><a href="/models-sitemap.xml" className="hover:underline hover:text-primary transition-colors">Models Sitemap</a></li>
              <li><a href="/states-sitemap.xml" className="hover:underline hover:text-primary transition-colors">States Sitemap</a></li>
              <li><a href="/organization-sitemap.xml" className="hover:underline hover:text-primary transition-colors">Organization Sitemap</a></li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}
