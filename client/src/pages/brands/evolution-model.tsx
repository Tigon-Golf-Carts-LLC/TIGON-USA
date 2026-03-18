import { useParams } from "wouter";
import { evolutionModels } from "@/data/evolution-models";
import StaticVehiclePage from "@/components/static-vehicle-page";
import NotFound from "@/pages/not-found";

const BRAND_COLOR = "#c8102e";
const ACCENT_COLOR = "#8b0f22";

export default function EvolutionModelPage() {
  const { model: slug } = useParams<{ model: string }>();
  const model = evolutionModels.find((m) => m.slug === slug);

  if (!model) return <NotFound />;

  return (
    <StaticVehiclePage
      model={model}
      brand="EVOLUTION"
      brandSlug="evolution"
      brandColor={BRAND_COLOR}
      accentColor={ACCENT_COLOR}
    />
  );
}
