import { useParams } from "wouter";
import { swiftEvModels } from "@/data/swift-ev-models";
import StaticVehiclePage from "@/components/static-vehicle-page";
import NotFound from "@/pages/not-found";

const BRAND_COLOR = "#0284c7";
const ACCENT_COLOR = "#0ea5e9";

export default function SwiftEvModelPage() {
  const { model: slug } = useParams<{ model: string }>();
  const model = swiftEvModels.find((m) => m.slug === slug);

  if (!model) return <NotFound />;

  return (
    <StaticVehiclePage
      model={model}
      brand="SWIFT EV"
      brandSlug="swift-ev"
      brandColor={BRAND_COLOR}
      accentColor={ACCENT_COLOR}
    />
  );
}
