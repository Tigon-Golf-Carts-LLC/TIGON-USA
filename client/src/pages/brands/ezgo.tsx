import { BRAND_CONFIGS } from "@/data/brands-config";
import { ezgoModels } from "@/vehicles/ezgo/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function EzgoPage() {
  return <BrandLandingPage config={BRAND_CONFIGS["ezgo"]} models={ezgoModels} />;
}
