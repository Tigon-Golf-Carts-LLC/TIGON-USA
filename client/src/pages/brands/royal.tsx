import { BRAND_CONFIGS } from "@/data/brands-config";
import { royalModels } from "@/vehicles/royal/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function RoyalPage() {
  return <BrandLandingPage config={BRAND_CONFIGS["royal"]} models={royalModels} />;
}
