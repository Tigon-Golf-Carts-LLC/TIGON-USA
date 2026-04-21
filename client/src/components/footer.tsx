import { Link } from "wouter";
import {
  SiFacebook, SiX, SiGoogle, SiPinterest, SiYoutube, SiInstagram, SiTiktok,
  SiVisa, SiDiscover, SiPaypal, SiMastercard, SiEbay,
} from "react-icons/si";
import { POLICY_GROUPS } from "@/data/policies";

const SOCIAL_LINKS = [
  { icon: SiFacebook, href: "https://www.facebook.com/TigonGolfCarts/", label: "Facebook" },
  { icon: SiX, href: "https://x.com/tigongolfcarts", label: "X" },
  { icon: SiGoogle, href: "https://g.page/tigongolfcarts", label: "Google" },
  { icon: SiPinterest, href: "https://www.pinterest.com/tigongolfcarts/", label: "Pinterest" },
  { icon: SiYoutube, href: "https://www.youtube.com/@TIGONGolfCarts", label: "YouTube" },
  { icon: SiInstagram, href: "https://www.instagram.com/tigongolfcarts/", label: "Instagram" },
  { icon: SiTiktok, href: "https://www.tiktok.com/@tigongolfcarts", label: "TikTok" },
];

const PAYMENT_ICONS = [
  { icon: SiVisa, label: "Visa", color: "#1a1f71" },
  { icon: SiDiscover, label: "Discover", color: "#ff6600" },
  { icon: SiPaypal, label: "PayPal", color: "#003087" },
  { icon: SiMastercard, label: "Mastercard", color: "#eb001b" },
  { icon: SiEbay, label: "eBay", color: "#e53238" },
];

const BOTTOM_LINKS = [
  { label: "INVENTORY", href: "/inventory" },
  { label: "SERVICE", href: "/financing" },
  { label: "LOCATIONS", href: "/location" },
  { label: "SITEMAP", href: "/location" },
];

export function Footer() {
  return (
    <footer
      className="border-t border-white/10"
      style={{ backgroundColor: "#272b2f" }}
      data-testid="footer"
    >
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-6">

        {/* ── POLICY COLUMNS ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          {POLICY_GROUPS.map((group) => (
            <div key={group.label}>
              <h3
                className="text-sm font-semibold text-white/80 mb-4 pb-1 border-b border-white/20 inline-block"
                style={{ textDecoration: "underline", textUnderlineOffset: "4px" }}
              >
                {group.label}
              </h3>
              <ul className="space-y-2.5">
                {group.policies.map((policy) => (
                  <li key={policy.slug} className="flex items-start gap-1.5">
                    <span className="text-primary font-bold leading-5 shrink-0">›</span>
                    <Link
                      href={`/policy/${policy.slug}`}
                      className="text-sm text-white/60 hover:text-white transition-colors leading-5"
                      data-testid={`link-footer-policy-${policy.slug}`}
                    >
                      {policy.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── CONNECT WITH US ── */}
        <div className="py-8 border-b border-white/10 text-center">
          <p className="text-xs font-semibold tracking-widest text-white/50 uppercase mb-4">
            Connect With Us
          </p>
          <div className="flex items-center justify-center gap-2.5 flex-wrap mb-6">
            {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: "#3a3f44" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#4a5058")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#3a3f44")}
                data-testid={`link-footer-social-${label.toLowerCase()}`}
              >
                <Icon className="w-4 h-4 text-white" />
              </a>
            ))}
          </div>

          {/* Payment icons */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {PAYMENT_ICONS.map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="h-8 px-2.5 rounded flex items-center justify-center"
                style={{ backgroundColor: "#fff" }}
                title={label}
              >
                <Icon className="h-5 w-auto" style={{ color }} />
              </div>
            ))}
          </div>
        </div>

        {/* ── BOTTOM QUICK LINKS ── */}
        <div className="py-6 border-b border-white/10">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {BOTTOM_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="flex items-start gap-1.5 text-xs font-semibold tracking-widest text-white/50 hover:text-white/80 uppercase transition-colors"
                data-testid={`link-footer-bottom-${label.toLowerCase()}`}
              >
                <span className="text-primary font-bold">›</span>
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* ── COPYRIGHT ── */}
        <div className="pt-5 text-center">
          <p className="text-xs text-white/40">
            Copyright &copy; {new Date().getFullYear()} &ndash;{" "}
            <a
              href="https://tigongolfcarts.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Tigon Golf Carts
            </a>{" "}
            All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
