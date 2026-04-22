import { Link, useLocation } from "wouter";
import { Phone, Menu, X, Sun, Moon, ChevronDown, CreditCard, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "@/components/theme-provider";
import { PHONE_NUMBER, PHONE_TEL } from "@/lib/constants";
import { useState, useRef, useEffect } from "react";

const APPLY_URL = "https://tigongolfcarts.com/apply-for-financing/";

const brandLinks = [
  { href: "/atlas", label: "ATLAS" },
  { href: "/bintelli", label: "BINTELLI" },
  { href: "/club-car", label: "CLUB CAR" },
  { href: "/coleman", label: "COLEMAN" },
  { href: "/columbia", label: "COLUMBIA" },
  { href: "/cricket", label: "CRICKET" },
  { href: "/cushman", label: "CUSHMAN" },
  { href: "/denago", label: "DENAGO" },
  { href: "/epic", label: "EPIC" },
  { href: "/evolution", label: "EVOLUTION" },
  { href: "/ezgo", label: "EZGO" },
  { href: "/icon", label: "ICON" },
  { href: "/royal", label: "ROYAL" },
  { href: "/star", label: "STAR" },
  { href: "/swift-ev", label: "SWIFT EV" },
  { href: "/tara-ev", label: "TARA EV" },
  { href: "/teko-ev", label: "TEKO EV" },
  { href: "/tomberline", label: "TOMBERLINE" },
  { href: "/yamaha", label: "YAMAHA" },
];

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/inventory", label: "Inventory" },
  { href: "/inventory/new", label: "New Carts" },
  { href: "/inventory/used", label: "Used Carts" },
  { href: "/financing", label: "Financing" },
];

export function Header() {
  const [location, navigate] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [mobileBrandsOpen, setMobileBrandsOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  function handleMobileSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = mobileSearch.trim();
    if (!q) return;
    setMobileMenuOpen(false);
    setMobileSearch("");
    navigate(`/inventory?search=${encodeURIComponent(q)}`);
  }

  const isBrandActive = brandLinks.some((b) => location.startsWith(b.href));

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setBrandsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-[100] border-b bg-background/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2">
              <img src="/logo-icon.ico" alt="" className="h-7 w-7" role="presentation" />
              <span className="text-xl font-bold tracking-tight">
                TIGON <span className="text-primary">USA</span>
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1" data-testid="nav-desktop">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={location === link.href ? "secondary" : "ghost"}
                  size="sm"
                  data-testid={`nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}

            <div className="relative" ref={dropdownRef}>
              <Button
                variant={isBrandActive ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setBrandsOpen((o) => !o)}
                data-testid="nav-brands"
                className="flex items-center gap-1"
              >
                Brands
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${brandsOpen ? "rotate-180" : ""}`} />
              </Button>

              {brandsOpen && (
                <div className="absolute left-0 top-full mt-1 w-40 rounded-md border bg-background shadow-lg py-1 z-[200]">
                  {brandLinks.map((link) => (
                    <Link key={link.href} href={link.href}>
                      <button
                        className={`w-full text-left px-3 py-2 text-sm font-medium hover:bg-muted transition-colors ${location.startsWith(link.href) ? "text-primary" : "text-foreground"}`}
                        onClick={() => setBrandsOpen(false)}
                        data-testid={`nav-brand-${link.label.toLowerCase()}`}
                      >
                        {link.label}
                      </button>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            <a href={PHONE_TEL} className="hidden sm:block">
              <Button data-testid="button-call-header">
                <Phone className="h-4 w-4 mr-2" />
                {PHONE_NUMBER}
              </Button>
            </a>
            <a href={PHONE_TEL} className="sm:hidden" aria-label={`Call TIGON USA at ${PHONE_NUMBER}`}>
              <Button size="icon" data-testid="button-call-header-mobile" aria-label={`Call ${PHONE_NUMBER}`}>
                <Phone className="h-4 w-4" />
              </Button>
            </a>

            <Button
              size="icon"
              variant="ghost"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background" data-testid="nav-mobile">
          <div className="px-4 py-3 space-y-1">
            {/* Search bar — mobile only */}
            <form onSubmit={handleMobileSearch} className="flex gap-2 mb-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  type="search"
                  placeholder="Search inventory..."
                  value={mobileSearch}
                  onChange={(e) => setMobileSearch(e.target.value)}
                  className="pl-9"
                  data-testid="input-mobile-search"
                />
              </div>
              <Button type="submit" size="icon" data-testid="button-mobile-search-submit" aria-label="Search">
                <Search className="h-4 w-4" />
              </Button>
            </form>

            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={location === link.href ? "secondary" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`nav-mobile-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}

            <Button
              variant={isBrandActive ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => setMobileBrandsOpen((o) => !o)}
              data-testid="nav-mobile-brands"
            >
              Brands
              <ChevronDown className={`h-3.5 w-3.5 ml-auto transition-transform duration-200 ${mobileBrandsOpen ? "rotate-180" : ""}`} />
            </Button>

            {mobileBrandsOpen && (
              <div className="pl-4 space-y-1">
                {brandLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <Button
                      variant={location.startsWith(link.href) ? "secondary" : "ghost"}
                      className="w-full justify-start text-sm"
                      onClick={() => { setMobileMenuOpen(false); setMobileBrandsOpen(false); }}
                      data-testid={`nav-mobile-brand-${link.label.toLowerCase()}`}
                    >
                      {link.label}
                    </Button>
                  </Link>
                ))}
              </div>
            )}

            <div className="border-t pt-3 mt-2 space-y-2">
              <a href={PHONE_TEL} className="block" data-testid="nav-mobile-call">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                  <Phone className="h-4 w-4" />
                  Call Now — {PHONE_NUMBER}
                </Button>
              </a>
              <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className="block" data-testid="nav-mobile-apply">
                <Button variant="outline" className="w-full gap-2">
                  <CreditCard className="h-4 w-4" />
                  Apply For 0% Financing
                </Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
