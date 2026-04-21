import { BRAND_CONFIGS } from "@/data/brands-config";
import { iconModels } from "@/vehicles/icon/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function IconPage() {
  return <BrandLandingPage config={BRAND_CONFIGS["icon"]} models={iconModels} />;
}
