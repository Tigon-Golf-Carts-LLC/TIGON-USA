import { BRAND_CONFIGS } from "@/data/brands-config";
import { clubcarModels } from "@/vehicles/club-car/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function ClubCarPage() {
  return <BrandLandingPage config={BRAND_CONFIGS["club-car"]} models={clubcarModels} />;
}
