import { useParams } from "wouter";
import { clubcarModels } from "@/vehicles/club-car/models";
import { BRAND_CONFIGS } from "@/data/brands-config";
import StaticVehiclePage from "@/components/static-vehicle-page";
import NotFound from "@/pages/not-found";

export default function ClubCarModelPage() {
  const { model: slug } = useParams<{ model: string }>();
  const model = clubcarModels.find((m) => m.slug === slug);
  if (!model) return <NotFound />;
  const config = BRAND_CONFIGS["club-car"];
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
