import { BRAND_CONFIGS } from "@/data/brands-config";
import { colemanModels } from "@/vehicles/coleman/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function ColemanPage() {
  return <BrandLandingPage config={BRAND_CONFIGS["coleman"]} models={colemanModels} />;
}
