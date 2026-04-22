import { useEffect } from "react";
import { Link } from "wouter";
import { MapPin, ChevronRight } from "lucide-react";
import { ALL_STATES } from "@/data/states";

export default function Locations() {
  useEffect(() => {
    document.title = "Golf Cart Dealership Locations by State | TIGON USA";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      (metaDesc as HTMLMetaElement).name = "description";
      document.head.appendChild(metaDesc);
    }
    (metaDesc as HTMLMetaElement).content =
      "Find TIGON USA golf carts available near you. We serve all 50 US states with new and used golf carts, street-legal models, and 0% financing. Browse your state now.";
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span>Location</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-2" data-testid="text-locations-title">
          Golf Carts for Sale — Browse by State
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          TIGON USA serves customers across all 50 states, Washington DC, and Puerto Rico. Select your location below to explore inventory, local golf cart communities, regulations, and financing options available near you.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4" data-testid="grid-states">
        {ALL_STATES.map((state) => (
          <Link key={state.slug} href={`/${state.slug}`}>
            <div
              className="group flex flex-col gap-2 border rounded-xl p-4 bg-card hover:border-primary hover:shadow-md transition-all cursor-pointer h-full"
              data-testid={`card-state-${state.slug}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <MapPin className="h-4 w-4 text-primary shrink-0" />
                  <h2
                    className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors truncate"
                    data-testid={`text-state-name-${state.slug}`}
                  >
                    {state.name}
                  </h2>
                </div>
                <span className="text-xs font-bold text-muted-foreground bg-muted px-1.5 py-0.5 rounded shrink-0">
                  {state.abbreviation}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-snug line-clamp-2">
                {state.cities.slice(0, 3).join(", ")}
              </p>
              <span className="text-xs text-primary font-medium mt-auto group-hover:underline">
                View {state.name} →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
