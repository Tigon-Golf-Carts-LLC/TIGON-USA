import { lazy, Suspense } from "react";
import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

// Home is eager — it is the landing page and must render immediately.
import Home from "@/pages/home";

// All other routes are lazy-loaded. Each page downloads only when first visited,
// dramatically reducing the initial JS bundle size, TBT, and FCP on mobile.
const Inventory        = lazy(() => import("@/pages/inventory"));
const CartDetail       = lazy(() => import("@/pages/cart-detail"));
const Financing        = lazy(() => import("@/pages/financing"));

const DenagoPage       = lazy(() => import("@/pages/brands/denago"));
const DenagoModelPage  = lazy(() => import("@/pages/brands/denago-model"));
const EvolutionPage    = lazy(() => import("@/pages/brands/evolution"));
const EvolutionModelPage = lazy(() => import("@/pages/brands/evolution-model"));
const SwiftEvPage      = lazy(() => import("@/pages/brands/swift-ev"));
const SwiftEvModelPage = lazy(() => import("@/pages/brands/swift-ev-model"));
const TekoEvPage       = lazy(() => import("@/pages/brands/teko-ev"));
const TekoEvModelPage  = lazy(() => import("@/pages/brands/teko-ev-model"));
const TaraEvPage       = lazy(() => import("@/pages/brands/tara-ev"));
const TaraEvModelPage  = lazy(() => import("@/pages/brands/tara-ev-model"));
const IconPage         = lazy(() => import("@/pages/brands/icon"));
const IconModelPage    = lazy(() => import("@/pages/brands/icon-model"));
const EpicPage         = lazy(() => import("@/pages/brands/epic"));
const EpicModelPage    = lazy(() => import("@/pages/brands/epic-model"));
const AtlasPage        = lazy(() => import("@/pages/brands/atlas"));
const AtlasModelPage   = lazy(() => import("@/pages/brands/atlas-model"));
const ClubCarPage      = lazy(() => import("@/pages/brands/club-car"));
const ClubCarModelPage = lazy(() => import("@/pages/brands/club-car-model"));
const RoyalPage        = lazy(() => import("@/pages/brands/royal"));
const RoyalModelPage   = lazy(() => import("@/pages/brands/royal-model"));
const CushmanPage      = lazy(() => import("@/pages/brands/cushman"));
const CushmanModelPage = lazy(() => import("@/pages/brands/cushman-model"));
const ColemanPage      = lazy(() => import("@/pages/brands/coleman"));
const ColemanModelPage = lazy(() => import("@/pages/brands/coleman-model"));
const ColumbiaPage     = lazy(() => import("@/pages/brands/columbia"));
const ColumbiaModelPage = lazy(() => import("@/pages/brands/columbia-model"));
const StarPage         = lazy(() => import("@/pages/brands/star"));
const StarModelPage    = lazy(() => import("@/pages/brands/star-model"));
const EzgoPage         = lazy(() => import("@/pages/brands/ezgo"));
const EzgoModelPage    = lazy(() => import("@/pages/brands/ezgo-model"));
const TomberlinePage   = lazy(() => import("@/pages/brands/tomberline"));
const TomberlineModelPage = lazy(() => import("@/pages/brands/tomberline-model"));
const YamahaPage       = lazy(() => import("@/pages/brands/yamaha"));
const YamahaModelPage  = lazy(() => import("@/pages/brands/yamaha-model"));
const BintelliPage     = lazy(() => import("@/pages/brands/bintelli"));
const BintelliModelPage = lazy(() => import("@/pages/brands/bintelli-model"));
const CricketPage      = lazy(() => import("@/pages/brands/cricket"));
const CricketModelPage = lazy(() => import("@/pages/brands/cricket-model"));

const StateLandingPage = lazy(() => import("@/pages/states/state-landing"));
const Locations        = lazy(() => import("@/pages/locations"));
const DealershipPage   = lazy(() => import("@/pages/dealerships/dealership-page"));
const PolicyPage       = lazy(() => import("@/pages/policy"));
const TaxonomyArchive  = lazy(() => import("@/pages/catalog/taxonomy-archive"));
const CountyPage       = lazy(() => import("@/pages/county-page"));
const TownPage         = lazy(() => import("@/pages/town-page"));
const CatalogAdmin     = lazy(() => import("@/pages/admin/catalog-admin"));
const SitemapPage      = lazy(() => import("@/pages/sitemap"));
const NotFound         = lazy(() => import("@/pages/not-found"));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/inventory" component={Inventory} />
          <Route path="/inventory/new" component={Inventory} />
          <Route path="/inventory/used" component={Inventory} />
          <Route path="/golfcart/:slug" component={CartDetail} />
          <Route path="/financing" component={Financing} />
          <Route path="/denago" component={DenagoPage} />
          <Route path="/denago/:model" component={DenagoModelPage} />
          <Route path="/evolution" component={EvolutionPage} />
          <Route path="/evolution/:model" component={EvolutionModelPage} />
          <Route path="/swift-ev" component={SwiftEvPage} />
          <Route path="/swift-ev/:model" component={SwiftEvModelPage} />
          <Route path="/teko-ev" component={TekoEvPage} />
          <Route path="/teko-ev/:model" component={TekoEvModelPage} />
          <Route path="/tara-ev" component={TaraEvPage} />
          <Route path="/tara-ev/:model" component={TaraEvModelPage} />
          <Route path="/icon" component={IconPage} />
          <Route path="/icon/:model" component={IconModelPage} />
          <Route path="/epic" component={EpicPage} />
          <Route path="/epic/:model" component={EpicModelPage} />
          <Route path="/atlas" component={AtlasPage} />
          <Route path="/atlas/:model" component={AtlasModelPage} />
          <Route path="/club-car" component={ClubCarPage} />
          <Route path="/club-car/:model" component={ClubCarModelPage} />
          <Route path="/royal" component={RoyalPage} />
          <Route path="/royal/:model" component={RoyalModelPage} />
          <Route path="/cushman" component={CushmanPage} />
          <Route path="/cushman/:model" component={CushmanModelPage} />
          <Route path="/coleman" component={ColemanPage} />
          <Route path="/coleman/:model" component={ColemanModelPage} />
          <Route path="/columbia" component={ColumbiaPage} />
          <Route path="/columbia/:model" component={ColumbiaModelPage} />
          <Route path="/star" component={StarPage} />
          <Route path="/star/:model" component={StarModelPage} />
          <Route path="/ezgo" component={EzgoPage} />
          <Route path="/ezgo/:model" component={EzgoModelPage} />
          <Route path="/tomberline" component={TomberlinePage} />
          <Route path="/tomberline/:model" component={TomberlineModelPage} />
          <Route path="/yamaha" component={YamahaPage} />
          <Route path="/yamaha/:model" component={YamahaModelPage} />
          <Route path="/bintelli" component={BintelliPage} />
          <Route path="/bintelli/:model" component={BintelliModelPage} />
          <Route path="/cricket" component={CricketPage} />
          <Route path="/cricket/:model" component={CricketModelPage} />
          <Route path="/location" component={Locations} />
          <Route path="/sitemap" component={SitemapPage} />
          <Route path="/admin/catalog" component={CatalogAdmin} />
          <Route path="/catalog/:taxonomySlug/:termSlug">
            {() => <TaxonomyArchive mode="full" />}
          </Route>
          <Route path="/category/:termSlug">
            {() => <TaxonomyArchive mode="category" />}
          </Route>
          <Route path="/tag/:termSlug">
            {() => <TaxonomyArchive mode="tag" />}
          </Route>
          <Route path="/hatfield" component={DealershipPage} />
          <Route path="/ocean-view" component={DealershipPage} />
          <Route path="/long-pond" component={DealershipPage} />
          <Route path="/pocono" component={DealershipPage} />
          <Route path="/dover" component={DealershipPage} />
          <Route path="/scranton-wilkes-barre" component={DealershipPage} />
          <Route path="/raleigh" component={DealershipPage} />
          <Route path="/south-bend" component={DealershipPage} />
          <Route path="/gloucester-point" component={DealershipPage} />
          <Route path="/bayville" component={DealershipPage} />
          <Route path="/waretown" component={DealershipPage} />
          <Route path="/orangeburg" component={DealershipPage} />
          <Route path="/swanton" component={DealershipPage} />
          <Route path="/lecanto" component={DealershipPage} />
          <Route path="/rio-grande" component={DealershipPage} />
          <Route path="/policy/:slug" component={PolicyPage} />
          <Route path="/:state/:county/:town" component={TownPage} />
          <Route path="/:state/:county" component={CountyPage} />
          <Route path="/:state" component={StateLandingPage} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col bg-background text-foreground">
            <Header />
            <main className="flex-1">
              <Router />
            </main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
