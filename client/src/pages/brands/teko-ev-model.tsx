import { useParams } from "wouter";
import { tekoEvModels } from "@/data/teko-ev-models";
import StaticVehiclePage from "@/components/static-vehicle-page";
import NotFound from "@/pages/not-found";

const BRAND_COLOR = "#c2410c";
const ACCENT_COLOR = "#ea580c";

export default function TekoEvModelPage() {
  const { model: slug } = useParams<{ model: string }>();
  const model = tekoEvModels.find((m) => m.slug === slug);

  if (!model) return <NotFound />;

  return (
    <StaticVehiclePage
      model={model}
      brand="TEKO EV"
      brandSlug="teko-ev"
      brandColor={BRAND_COLOR}
      accentColor={ACCENT_COLOR}
    />
  );
}
