import { BRAND_CONFIGS } from "@/data/brands-config";
import { epicModels } from "@/vehicles/epic/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function EpicPage() {
  return <BrandLandingPage config={BRAND_CONFIGS["epic"]} models={epicModels} />;
}
