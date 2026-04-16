import { Link } from "wouter";
import { Phone, MapPin } from "lucide-react";
import { PHONE_NUMBER, PHONE_TEL } from "@/lib/constants";
import { DEALERSHIPS } from "@/data/dealerships";

const APPLY_URL = "https://tigongolfcarts.com/apply-for-financing/";

export function Footer() {
  return (
    <footer className="border-t bg-card" data-testid="footer">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo-icon.ico" alt="TIGON USA" className="h-6 w-6" />
              <span className="text-lg font-bold">TIGON <span className="text-primary">USA</span></span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your premier destination for new and used golf carts. We carry top brands and offer
              competitive pricing with locations across the East Coast.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-home">
                Home
              </Link>
              <Link href="/inventory" className="block text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-inventory">
                All Inventory
              </Link>
              <Link href="/inventory?isNew=true" className="block text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-new">
                New Carts
              </Link>
              <Link href="/inventory?isUsed=true" className="block text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-used">
                Used Carts
              </Link>
              <Link href="/financing" className="block text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-financing">
                Financing
              </Link>
              <Link href="/location" className="block text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-locations">
                Locations
              </Link>
              <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className="block text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-apply">
                Apply for Financing
              </a>
            </div>
          </div>

          {/* Dealership Locations */}
          <div>
            <h3 className="font-semibold mb-4">Dealership Locations</h3>
            <div className="space-y-2">
              {DEALERSHIPS.map((dealer) => (
                <Link
                  key={dealer.slug}
                  href={`/${dealer.slug}`}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid={`link-footer-dealer-${dealer.slug}`}
                >
                  <MapPin className="h-3 w-3 shrink-0 text-primary" />
                  {dealer.city}, {dealer.stateAbbr}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2 text-primary font-semibold text-lg hover:opacity-80 transition-opacity"
              data-testid="link-footer-phone"
            >
              <Phone className="h-5 w-5" />
              {PHONE_NUMBER}
            </a>
            <p className="text-sm text-muted-foreground mt-3">
              Call us today to learn more about our inventory and current specials.
            </p>
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-sm text-primary hover:underline"
              data-testid="link-footer-apply-cta"
            >
              Apply for 0% Financing →
            </a>
          </div>

        </div>

        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TIGON USA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
