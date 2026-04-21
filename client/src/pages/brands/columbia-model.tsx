import { useParams } from "wouter";
import { columbiaModels } from "@/vehicles/columbia/models";
import { BRAND_CONFIGS } from "@/data/brands-config";
import StaticVehiclePage from "@/components/static-vehicle-page";
import NotFound from "@/pages/not-found";

export default function ColumbiaModelPage() {
  const { model: slug } = useParams<{ model: string }>();
  const model = columbiaModels.find((m) => m.slug === slug);
  if (!model) return <NotFound />;
  const config = BRAND_CONFIGS["columbia"];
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
