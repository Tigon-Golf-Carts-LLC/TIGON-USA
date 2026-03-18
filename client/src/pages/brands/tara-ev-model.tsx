import { useParams } from "wouter";
import { taraEvModels } from "@/data/tara-ev-models";
import StaticVehiclePage from "@/components/static-vehicle-page";
import NotFound from "@/pages/not-found";

const BRAND_COLOR = "#6d28d9";
const ACCENT_COLOR = "#7c3aed";

export default function TaraEvModelPage() {
  const { model: slug } = useParams<{ model: string }>();
  const model = taraEvModels.find((m) => m.slug === slug);

  if (!model) return <NotFound />;

  return (
    <StaticVehiclePage
      model={model}
      brand="TARA EV"
      brandSlug="tara-ev"
      brandColor={BRAND_COLOR}
      accentColor={ACCENT_COLOR}
    />
  );
}
