import { BRAND_CONFIGS } from "@/data/brands-config";
import { bintelliModels } from "@/vehicles/bintelli/models";
import BrandLandingPage from "@/components/brand-landing-page";

export default function BintelliPage() {
  return <BrandLandingPage config={BRAND_CONFIGS["bintelli"]} models={bintelliModels} />;
}
