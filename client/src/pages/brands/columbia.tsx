import { BRAND_CONFIGS } from "@/data/brands-config";
import { columbiaModels } from "@/vehicles/columbia/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function ColumbiaPage() {
  return <BrandLandingPage config={BRAND_CONFIGS["columbia"]} models={columbiaModels} />;
}
