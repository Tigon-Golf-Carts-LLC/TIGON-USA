import { useParams } from "wouter";
import { cricketModels } from "@/vehicles/cricket/models";
import { BRAND_CONFIGS } from "@/data/brands-config";
import StaticVehiclePage from "@/components/static-vehicle-page";
import NotFound from "@/pages/not-found";

export default function CricketModelPage() {
  const { model: slug } = useParams<{ model: string }>();
  const model = cricketModels.find((m) => m.slug === slug);
  if (!model) return <NotFound />;
  const config = BRAND_CONFIGS["cricket"];
  return (
    <StaticVehiclePage
      model={model}
      brand={config.name}
      brandSlug={config.slug}
      brandColor={config.brandColor}
      accentColor={config.accentColor}
    />
  );
}
