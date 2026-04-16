import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Phone, ChevronLeft, Zap, Fuel, Shield, Users, MapPin, Calendar, Gauge, Clock, Battery, Wrench, CheckCircle2, Mail, Link2, Share2, MessageSquare, Navigation } from "lucide-react";
import { SiFacebook, SiInstagram, SiPinterest } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { PdfSticker } from "@/components/pdf-sticker";
import { TaxonomyBadges } from "@/components/taxonomy-badges";
import { RelatedProducts } from "@/components/related-products";
import type { Cart, Store } from "@shared/schema";
import { formatPrice, getAllCartImages, buildCartTitle, PHONE_NUMBER, PHONE_TEL, STATE_ABBREVIATIONS } from "@/lib/constants";
import { DEALERSHIPS } from "@/data/dealerships";
import { useState } from "react";

function SpecRow({ label, value, icon: Icon }: { label: string; value: string; icon?: any }) {
  return (
    <div className="flex items-center justify-between py-2.5 text-sm">
      <span className="text-muted-foreground flex items-center gap-2">
        {Icon && <Icon className="h-4 w-4" />}
        {label}
      </span>
      <span className="font-medium text-right">{value}</span>
    </div>
  );
}

interface SlugMap {
  slugToId: Record<string, string>;
  idToSlug: Record<string, string>;
}

export default function CartDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [selectedImage, setSelectedImage] = useState(0);
  const [copied, setCopied] = useState(false);
  const [instaCopied, setInstaCopied] = useState(false);

  const { data: slugMap, isLoading: slugMapLoading } = useQuery<SlugMap>({
    queryKey: ["/api/slug-map"],
  });

  const cartId = slugMap?.slugToId[slug || ""] || slug || "";

  const { data: cart, isLoading: cartLoading, error } = useQuery<Cart>({
    queryKey: ["/api/cart", cartId],
    enabled: !!cartId && !slugMapLoading,
  });

  const isLoading = slugMapLoading || cartLoading;

  const { data: stores } = useQuery<Store[]>({
    queryKey: ["/api/stores"],
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-6">
        <Skeleton className="h-6 w-32 mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Skeleton className="aspect-[4/3] rounded-md" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-10 w-40" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !cart) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Cart Not Found</h1>
        <p className="text-muted-foreground mb-6">This vehicle may no longer be available.</p>
        <Link href="/inventory">
          <Button data-testid="button-back-inventory">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Inventory
          </Button>
        </Link>
      </div>
    );
  }

  const make = cart.cartType?.make || "";
  const model = cart.cartType?.model || "";
  const color = cart.cartAttributes?.cartColor || "";
  const title = buildCartTitle(make, model, color);
  const numericPrice = cart.retailPrice || 0;
  const price = formatPrice(numericPrice);
  // ── CONDITION LOGIC ──────────────────────────────────────────────────────────
  // Primary: DMS API field `isUsed === true` → USED
  // Fallback: if cart year < current year (2026), treat as USED
  //   because DMS often sends isUsed: false/null for older inventory
  // ─────────────────────────────────────────────────────────────────────────────
  const CURRENT_YEAR = new Date().getFullYear();
  const cartYearNum = cart.cartType?.year ? Number(cart.cartType.year) : null;
  const isUsed = cart.isUsed === true || (cartYearNum !== null && cartYearNum < CURRENT_YEAR);
  const isElectric = cart.isElectric === true;
  const isStreetLegal = cart.title?.isStreetLegal === true;
  const year = cart.cartType?.year || "";
  const passengers = cart.cartAttributes?.passengers || "";
  const images = getAllCartImages(cart.imageUrls);

  const storeId = cart.cartLocation?.locationId;
  const store = stores?.find((s) => s.storeId === storeId);
  const locationStr = store
    ? `${store.address.city}, ${STATE_ABBREVIATIONS[store.address.state || ""] || store.address.state || ""}`
    : "";

  // Match the DMS store to a dealership record (for map embed, phone, directions)
  const dealer = store
    ? DEALERSHIPS.find(
        (d) => d.city.toLowerCase().trim() === (store.address.city?.toLowerCase().trim() ?? "")
      )
    : undefined;
  const dealerMapSrc = dealer
    ? `https://maps.google.com/maps?q=${dealer.lat},${dealer.lng}&z=15&output=embed`
    : store
    ? `https://maps.google.com/maps?q=${encodeURIComponent(
        [store.address.address1, store.address.city, store.address.state, store.address.postalCode]
          .filter(Boolean)
          .join(", ")
      )}&z=15&output=embed`
    : null;
  const dealerDirectionsUrl = dealer
    ? `https://www.google.com/maps/dir/?api=1&destination=${dealer.lat},${dealer.lng}`
    : store
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        [store.address.address1, store.address.city, store.address.state, store.address.postalCode]
          .filter(Boolean)
          .join(", ")
      )}`
    : null;
  const dealerPhone = dealer?.phone ?? PHONE_NUMBER;
  const dealerPhoneTel = dealer?.phoneTel ?? PHONE_TEL;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="mb-6">
        <Link href="/inventory">
          <Button variant="ghost" size="sm" data-testid="button-back">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Inventory
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-3">
          <div className="relative overflow-hidden rounded-md bg-muted">
            <img
              src={images[selectedImage]}
              alt={title}
              className="w-full aspect-[4/3] object-cover"
              data-testid="img-cart-main"
            />
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
              <Badge variant={isUsed ? "secondary" : "default"}>
                {isUsed ? "Used" : "New"}
              </Badge>
              {isStreetLegal && (
                <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
                  <Shield className="h-3 w-3 mr-1" />
                  Street Legal
                </Badge>
              )}
            </div>
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`shrink-0 w-20 h-16 rounded-md overflow-hidden border-2 transition-colors ${
                    selectedImage === i ? "border-primary" : "border-transparent"
                  }`}
                  data-testid={`button-thumb-${i}`}
                >
                  <img src={img} alt={`${title} - ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Monroney / Window Sticker */}
          <PdfSticker cartId={cart._id} title={title} />
        </div>

        <div className="space-y-6">
          <div>
            {year && <span className="text-sm text-muted-foreground">{year}</span>}
            <h1 className="text-2xl sm:text-3xl font-bold mt-1" data-testid="text-cart-title">{title}</h1>
            {locationStr && (
              dealer?.googleMapsUrl ? (
                <a
                  href={dealer.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-muted-foreground mt-2 hover:text-primary transition-colors w-fit"
                  data-testid="link-dealer-location"
                >
                  <MapPin className="h-4 w-4 text-primary" />
                  {locationStr}
                  {store && <span>- {store.name}</span>}
                </a>
              ) : (
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  {locationStr}
                  {store && <span>- {store.name}</span>}
                </div>
              )
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">
              {isElectric ? <Zap className="h-3 w-3 mr-1" /> : <Fuel className="h-3 w-3 mr-1" />}
              {isElectric ? "Electric" : "Gas"}
            </Badge>
            {passengers && (
              <Badge variant="outline">
                <Users className="h-3 w-3 mr-1" />
                {passengers}
              </Badge>
            )}
            {cart.cartAttributes?.driveTrain && (
              <Badge variant="outline">{cart.cartAttributes.driveTrain}</Badge>
            )}
            {cart.cartAttributes?.isLifted && (
              <Badge variant="outline">Lifted</Badge>
            )}
          </div>

          <TaxonomyBadges productId={cart._id} />

          <div className="bg-primary/5 dark:bg-primary/10 rounded-md p-5 space-y-3">
            <p className="text-3xl font-bold text-primary" data-testid="text-cart-price">{price}</p>
            {numericPrice > 0 && (
              <div data-testid="text-financing-price">
                <p className="text-lg font-semibold">
                  As low as {formatPrice(numericPrice / 48)}/mo
                </p>
                <p className="text-sm text-muted-foreground">0% APR for 48 months</p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <a href={PHONE_TEL} className="block">
              <Button className="w-full" size="lg" data-testid="button-call-now">
                <Phone className="h-5 w-5 mr-2" />
                Call Now - {PHONE_NUMBER}
              </Button>
            </a>
            <Link href="/financing">
              <Button variant="outline" className="w-full" size="lg" data-testid="button-apply-now">
                Apply Now - 0% Financing
              </Button>
            </Link>
          </div>

          {/* Social Sharing */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full" data-testid="button-share-open">
                <Share2 className="h-4 w-4 mr-2" />
                Share This Cart
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-72 p-4" align="start" data-testid="popover-share">
              <p className="text-sm font-semibold mb-3">Share this cart</p>

              <div className="grid grid-cols-5 gap-2 mb-4">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="button-share-facebook"
                  className="flex flex-col items-center gap-1.5 group"
                >
                  <div className="h-11 w-11 rounded-full border flex items-center justify-center group-hover:border-[#1877F2] group-hover:text-[#1877F2] transition-colors">
                    <SiFacebook className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] text-muted-foreground">Facebook</span>
                </a>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(typeof window !== "undefined" ? window.location.href : "");
                    setInstaCopied(true);
                    setTimeout(() => setInstaCopied(false), 2500);
                  }}
                  data-testid="button-share-instagram"
                  className="flex flex-col items-center gap-1.5 group"
                >
                  <div className="h-11 w-11 rounded-full border flex items-center justify-center group-hover:border-[#E1306C] group-hover:text-[#E1306C] transition-colors">
                    <SiInstagram className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] text-muted-foreground">Instagram</span>
                </button>

                <a
                  href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}&description=${encodeURIComponent(title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="button-share-pinterest"
                  className="flex flex-col items-center gap-1.5 group"
                >
                  <div className="h-11 w-11 rounded-full border flex items-center justify-center group-hover:border-[#E60023] group-hover:text-[#E60023] transition-colors">
                    <SiPinterest className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] text-muted-foreground">Pinterest</span>
                </a>

                <a
                  href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Check out this golf cart: ${typeof window !== "undefined" ? window.location.href : ""}`)}`}
                  data-testid="button-share-email"
                  className="flex flex-col items-center gap-1.5 group"
                >
                  <div className="h-11 w-11 rounded-full border flex items-center justify-center group-hover:border-primary group-hover:text-primary transition-colors">
                    <Mail className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] text-muted-foreground">Email</span>
                </a>

                <a
                  href={`sms:?&body=${encodeURIComponent(`Check out this golf cart: ${typeof window !== "undefined" ? window.location.href : ""}`)}`}
                  data-testid="button-share-sms"
                  className="flex flex-col items-center gap-1.5 group"
                >
                  <div className="h-11 w-11 rounded-full border flex items-center justify-center group-hover:border-green-500 group-hover:text-green-500 transition-colors">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] text-muted-foreground">Text</span>
                </a>
              </div>

              <div className="flex items-center gap-2 bg-muted rounded-md px-3 py-2">
                <span className="text-xs text-muted-foreground truncate flex-1">
                  {typeof window !== "undefined" ? window.location.href : ""}
                </span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(typeof window !== "undefined" ? window.location.href : "");
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2500);
                  }}
                  className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {copied ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <Link2 className="h-4 w-4" />}
                </button>
              </div>
              {(copied || instaCopied) && (
                <p className="text-xs text-green-500 mt-2 font-medium">
                  {instaCopied ? "Copied! Open Instagram and paste." : "Link copied to clipboard!"}
                </p>
              )}
            </PopoverContent>
          </Popover>

          <Accordion type="multiple" className="w-full space-y-2">
            <AccordionItem value="specs" className="border rounded-lg px-4" data-testid="accordion-specs">
              <AccordionTrigger className="text-sm font-semibold hover:no-underline py-3">
                Specifications
              </AccordionTrigger>
              <AccordionContent>
                <div className="divide-y pb-1">
                  {make && <SpecRow label="Make" value={make} />}
                  {model && <SpecRow label="Model" value={model} />}
                  {year && <SpecRow label="Year" value={year} icon={Calendar} />}
                  {color && <SpecRow label="Color" value={color} />}
                  {cart.cartAttributes?.seatColor && (
                    <SpecRow label="Seat Color" value={cart.cartAttributes.seatColor} />
                  )}
                  {passengers && <SpecRow label="Passengers" value={passengers} icon={Users} />}
                  {cart.cartAttributes?.driveTrain && (
                    <SpecRow label="Drivetrain" value={cart.cartAttributes.driveTrain} />
                  )}
                  {cart.cartAttributes?.tireType && (
                    <SpecRow label="Tires" value={cart.cartAttributes.tireType} />
                  )}
                  {cart.cartAttributes?.tireRimSize && (
                    <SpecRow label="Rim Size" value={`${cart.cartAttributes.tireRimSize}"`} />
                  )}
                  {isStreetLegal && <SpecRow label="Street Legal" value="Yes" icon={Shield} />}
                  {cart.cartAttributes?.hasSoundSystem !== null && cart.cartAttributes?.hasSoundSystem !== undefined && (
                    <SpecRow label="Sound System" value={cart.cartAttributes.hasSoundSystem ? "Yes" : "No"} />
                  )}
                  {cart.cartAttributes?.isLifted !== null && cart.cartAttributes?.isLifted !== undefined && (
                    <SpecRow label="Lift Kit" value={cart.cartAttributes.isLifted ? "Yes" : "No"} />
                  )}
                  {cart.cartAttributes?.hasHitch !== null && cart.cartAttributes?.hasHitch !== undefined && (
                    <SpecRow label="Receiver Hitch" value={cart.cartAttributes.hasHitch ? "Yes" : "No"} />
                  )}
                  {cart.cartAttributes?.hasExtendedTop !== null && cart.cartAttributes?.hasExtendedTop !== undefined && (
                    <SpecRow label="Extended Top" value={cart.cartAttributes.hasExtendedTop ? "Yes" : "No"} />
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="battery" className="border rounded-lg px-4" data-testid="accordion-battery">
              <AccordionTrigger className="text-sm font-semibold hover:no-underline py-3">
                {isElectric ? "Battery" : "Engine"}
              </AccordionTrigger>
              <AccordionContent>
                <div className="divide-y pb-1">
                  {isElectric && cart.battery ? (
                    <>
                      {cart.battery.type && <SpecRow label="Battery Type" value={cart.battery.type} icon={Battery} />}
                      {cart.battery.brand && <SpecRow label="Brand" value={cart.battery.brand} />}
                      {cart.battery.year && <SpecRow label="Battery Year" value={cart.battery.year} />}
                      {cart.battery.ampHours && <SpecRow label="Capacity" value={`${cart.battery.ampHours} Ah`} />}
                      {cart.battery.packVoltage && <SpecRow label="Pack Voltage" value={`${cart.battery.packVoltage}V`} />}
                      {cart.battery.batteryVoltage && <SpecRow label="Cell Voltage" value={`${cart.battery.batteryVoltage}V`} />}
                      {cart.battery.warrantyLength && <SpecRow label="Battery Warranty" value={cart.battery.warrantyLength} icon={Wrench} />}
                    </>
                  ) : cart.engine ? (
                    <>
                      {cart.engine.make && <SpecRow label="Engine" value={cart.engine.make} />}
                      {cart.engine.horsepower && <SpecRow label="Horsepower" value={`${cart.engine.horsepower} HP`} />}
                      {cart.engine.stroke && <SpecRow label="Stroke" value={cart.engine.stroke} />}
                    </>
                  ) : (
                    <p className="text-sm text-muted-foreground py-4 text-center">
                      No {isElectric ? "battery" : "engine"} information available.
                    </p>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="details" className="border rounded-lg px-4" data-testid="accordion-details">
              <AccordionTrigger className="text-sm font-semibold hover:no-underline py-3">
                Details
              </AccordionTrigger>
              <AccordionContent>
                <div className="divide-y pb-1">
                  <SpecRow label="Condition" value={isUsed ? "Used" : "New"} />
                  <SpecRow label="Odometer" value={isUsed ? String(cart.odometer || 0) : "0"} icon={Gauge} />
                  <SpecRow label="Power" value={isElectric ? "Electric" : "Gas"} icon={isElectric ? Zap : Fuel} />
                  {cart.serialNo && <SpecRow label="Serial Number" value={cart.serialNo} />}
                  {cart.vinNo && <SpecRow label="VIN" value={cart.vinNo} />}
                  {cart.hour && <SpecRow label="Hours" value={String(cart.hour)} icon={Clock} />}
                  {cart.warrantyLength && <SpecRow label="Warranty" value={cart.warrantyLength} icon={Wrench} />}
                </div>
              </AccordionContent>
            </AccordionItem>

          </Accordion>

          {dealerMapSrc && (
            <div className="border rounded-lg p-4 space-y-3" data-testid="section-dealer-location">
              <div>
                <h2 className="text-sm font-semibold flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Dealership Location
                </h2>
                {(dealer?.name ?? store?.name) && (
                  <p className="text-sm text-muted-foreground mt-0.5">{dealer?.name ?? store?.name}</p>
                )}
                {dealer?.address && (
                  <p className="text-xs text-muted-foreground">{dealer.address}</p>
                )}
              </div>
              <div className="rounded-md overflow-hidden border">
                <iframe
                  src={dealerMapSrc}
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dealership Location Map"
                  data-testid="iframe-dealer-map"
                />
              </div>
              <div className="flex gap-2">
                <a
                  href={dealerDirectionsUrl ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                  data-testid="button-dealer-directions"
                >
                  <Button variant="outline" className="w-full" size="sm">
                    <Navigation className="h-4 w-4 mr-2" />
                    Get Directions
                  </Button>
                </a>
                <a href={dealerPhoneTel} className="flex-1" data-testid="button-dealer-call">
                  <Button className="w-full" size="sm">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now — {dealerPhone}
                  </Button>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-12 pt-8 border-t">
        <RelatedProducts productId={cart._id} limit={4} />
      </div>
    </div>
  );
}
