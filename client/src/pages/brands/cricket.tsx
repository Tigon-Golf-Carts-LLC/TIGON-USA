import { BRAND_CONFIGS } from "@/data/brands-config";
import { cricketModels } from "@/vehicles/cricket/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function CricketPage() {
  return <BrandLandingPage config={BRAND_CONFIGS["cricket"]} models={cricketModels} />;
}
