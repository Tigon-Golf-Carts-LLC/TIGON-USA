import { BRAND_CONFIGS } from "@/data/brands-config";
import { starModels } from "@/vehicles/star/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function StarPage() {
  return <BrandLandingPage config={BRAND_CONFIGS["star"]} models={starModels} />;
}
