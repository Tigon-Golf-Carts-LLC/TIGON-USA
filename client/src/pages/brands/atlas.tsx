import { BRAND_CONFIGS } from "@/data/brands-config";
import { atlasModels } from "@/vehicles/atlas/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function AtlasPage() {
  return <BrandLandingPage config={BRAND_CONFIGS["atlas"]} models={atlasModels} />;
}
