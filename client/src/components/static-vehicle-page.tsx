import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Zap, Shield, Award, Settings, Users, Gauge, ChevronRight, ExternalLink } from "lucide-react";
import { PHONE_NUMBER, PHONE_TEL } from "@/lib/constants";

const APPLY_URL = "https://tigongolfcarts.com/apply-for-financing/";

interface VehicleModel {
  slug: string;
  name: string;
  series: string;
  tagline: string;
  description: string;
  price: string;
  seats: string;
  range: string;
  topSpeed: string;
  driveType: string;
  image: string;
  features: string[];
  specs: { label: string; value: string }[];
  tigoUrl: string;
  category: string;
}

interface StaticVehiclePageProps {
  model: VehicleModel;
  brand: string;
  brandSlug: string;
  brandColor: string;
  accentColor: string;
}

function getPricing(price: string): { msrp: string; monthly: string } | null {
  const cleaned = price.replace(/[$,]/g, "").trim();
  const num = parseFloat(cleaned);
  if (isNaN(num)) return null;
  const monthly = Math.ceil(num / 36);
  return {
    msrp: `$${num.toLocaleString("en-US")}`,
    monthly: `$${monthly.toLocaleString("en-US")}`,
  };
}

export default function StaticVehiclePage({ model, brand, brandSlug, brandColor, accentColor }: StaticVehiclePageProps) {
  const pricing = getPricing(model.price);
  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <nav className="border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/inventory" className="hover:text-foreground transition-colors">Inventory</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href={`/${brandSlug}`} className="hover:text-foreground transition-colors">{brand}</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium">{model.series}</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-12 px-4" style={{ background: `linear-gradient(135deg, ${brandColor}08 0%, transparent 60%)` }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Text */}
            <div className="order-2 lg:order-1">
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge
                  className="px-4 py-1.5 text-sm font-semibold text-white"
                  style={{ backgroundColor: brandColor }}
                  data-testid="badge-brand"
                >
                  {brand}®
                </Badge>
                <Badge variant="outline" className="px-3 py-1.5 text-sm">
                  {model.category}
                </Badge>
              </div>

              <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-3 leading-tight" data-testid="text-model-name">
                {model.series}
              </h1>
              <p className="text-lg font-medium mb-4" style={{ color: brandColor }} data-testid="text-tagline">
                {model.tagline}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8 text-base" data-testid="text-description">
                {model.description}
              </p>

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {[
                  { label: "Seats", value: model.seats },
                  { label: "Range", value: model.range },
                  { label: "Top Speed", value: model.topSpeed },
                  { label: "Drive", value: model.driveType },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border bg-muted/40 p-3 text-center"
                    data-testid={`stat-${stat.label.toLowerCase()}`}
                  >
                    <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-1">
                      {stat.label}
                    </div>
                    <div className="text-sm font-bold">{stat.value}</div>
                  </div>
                ))}
              </div>

              {/* Pricing */}
              {pricing && (
                <div className="rounded-xl border bg-muted/30 px-5 py-4 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-0.5">MSRP</p>
                    <p className="text-3xl font-extrabold tracking-tight" style={{ color: brandColor }} data-testid="text-msrp">
                      {pricing.msrp}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-0.5">0% Financing — 36 months</p>
                    <p className="text-2xl font-bold" data-testid="text-monthly">
                      {pricing.monthly}<span className="text-base font-medium text-muted-foreground">/mo</span>
                    </p>
                  </div>
                </div>
              )}

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a href={PHONE_TEL} data-testid="button-call-now" className="flex-1">
                  <Button size="lg" style={{ backgroundColor: brandColor }} className="w-full text-white hover:opacity-90">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now — {PHONE_NUMBER}
                  </Button>
                </a>
                <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" data-testid="button-apply-now" className="flex-1">
                  <Button size="lg" variant="outline" className="w-full border-2" style={{ borderColor: brandColor, color: brandColor }}>
                    Apply Now — 0% Financing
                  </Button>
                </a>
              </div>
            </div>

            {/* Image */}
            <div className="order-1 lg:order-2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-muted">
                <img
                  src={model.image}
                  alt={`${model.name} - TIGON USA`}
                  className="w-full h-auto object-cover"
                  data-testid="img-vehicle"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-14 px-4 bg-muted/20 border-y">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-2">Key Features</h2>
            <p className="text-muted-foreground">What makes the {model.series} stand out</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Zap, label: "Electric Power", desc: "Efficient AC electric motor for clean, quiet operation." },
              { icon: Shield, label: "Built to Last", desc: "Commercial-grade construction for years of reliable use." },
              { icon: Settings, label: "Low Maintenance", desc: "Electric drivetrain minimizes service requirements." },
              { icon: Award, label: "Premium Quality", desc: "Industry-leading components and craftsmanship." },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border bg-background p-5 flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: `${brandColor}15` }}>
                  <item.icon className="h-6 w-6" style={{ color: brandColor }} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1">{item.label}</h3>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs & Features Side-by-Side */}
      <section className="py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Specs Table */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Gauge className="h-6 w-6" style={{ color: brandColor }} />
                Technical Specifications
              </h2>
              <div className="rounded-xl border overflow-hidden">
                {model.specs.map((spec, i) => (
                  <div
                    key={spec.label}
                    className={`flex items-center justify-between px-5 py-3.5 ${i % 2 === 0 ? "bg-muted/30" : "bg-background"}`}
                    data-testid={`spec-${spec.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    <span className="text-sm font-medium text-muted-foreground">{spec.label}</span>
                    <span className="text-sm font-semibold">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Feature List */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Users className="h-6 w-6" style={{ color: brandColor }} />
                Standard Features
              </h2>
              <ul className="space-y-3">
                {model.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${brandColor}20` }}>
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: brandColor }} />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* More details link */}
              <div className="mt-8 p-4 rounded-xl border bg-muted/30">
                <p className="text-sm text-muted-foreground mb-3">
                  Visit the official {brand} site for full specification sheets, color options, and accessories.
                </p>
                <a href={model.tigoUrl} target="_blank" rel="noopener noreferrer" data-testid="link-manufacturer">
                  <Button variant="outline" size="sm" className="gap-2">
                    <ExternalLink className="h-3.5 w-3.5" />
                    View Dealership Details
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-14 px-4 text-white" style={{ background: `linear-gradient(135deg, ${brandColor} 0%, ${accentColor} 100%)` }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-3">
            Interested in the {model.series}?
          </h2>
          <p className="text-white/80 mb-8 text-lg">
            Call TIGON USA today to check availability, current pricing, and 0% financing options.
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

      {/* Back to Brand */}
      <section className="py-8 px-4 border-t bg-muted/20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Browse all {brand} models available at TIGON USA dealerships.
          </p>
          <div className="flex gap-3">
            <Link href={`/${brandSlug}`}>
              <Button variant="outline" size="sm" data-testid="button-back-brand">
                All {brand} Models
              </Button>
            </Link>
            <Link href="/inventory">
              <Button variant="outline" size="sm" data-testid="button-back-inventory">
                Full Inventory
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
