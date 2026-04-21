import { BRAND_CONFIGS } from "@/data/brands-config";
import { cushmanModels } from "@/vehicles/cushman/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function CushmanPage() {
  return <BrandLandingPage config={BRAND_CONFIGS["cushman"]} models={cushmanModels} />;
}
