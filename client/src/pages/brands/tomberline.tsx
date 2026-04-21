import { BRAND_CONFIGS } from "@/data/brands-config";
import { tomberlineModels } from "@/vehicles/tomberline/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function TomberlinePage() {
  return <BrandLandingPage config={BRAND_CONFIGS["tomberline"]} models={tomberlineModels} />;
}
