import { BRAND_CONFIGS } from "@/data/brands-config";
import { yamahaModels } from "@/vehicles/yamaha/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function YamahaPage() {
  return <BrandLandingPage config={BRAND_CONFIGS["yamaha"]} models={yamahaModels} />;
}
