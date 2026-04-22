import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Home from "@/pages/home";
import Inventory from "@/pages/inventory";
import CartDetail from "@/pages/cart-detail";
import Financing from "@/pages/financing";
import DenagoPage from "@/pages/brands/denago";
import DenagoModelPage from "@/pages/brands/denago-model";
import EvolutionPage from "@/pages/brands/evolution";
import EvolutionModelPage from "@/pages/brands/evolution-model";
import SwiftEvPage from "@/pages/brands/swift-ev";
import SwiftEvModelPage from "@/pages/brands/swift-ev-model";
import TekoEvPage from "@/pages/brands/teko-ev";
import TekoEvModelPage from "@/pages/brands/teko-ev-model";
import TaraEvPage from "@/pages/brands/tara-ev";
import TaraEvModelPage from "@/pages/brands/tara-ev-model";
import IconPage from "@/pages/brands/icon";
import IconModelPage from "@/pages/brands/icon-model";
import EpicPage from "@/pages/brands/epic";
import EpicModelPage from "@/pages/brands/epic-model";
import AtlasPage from "@/pages/brands/atlas";
import AtlasModelPage from "@/pages/brands/atlas-model";
import ClubCarPage from "@/pages/brands/club-car";
import ClubCarModelPage from "@/pages/brands/club-car-model";
import RoyalPage from "@/pages/brands/royal";
import RoyalModelPage from "@/pages/brands/royal-model";
import CushmanPage from "@/pages/brands/cushman";
import CushmanModelPage from "@/pages/brands/cushman-model";
import ColemanPage from "@/pages/brands/coleman";
import ColemanModelPage from "@/pages/brands/coleman-model";
import ColumbiaPage from "@/pages/brands/columbia";
import ColumbiaModelPage from "@/pages/brands/columbia-model";
import StarPage from "@/pages/brands/star";
import StarModelPage from "@/pages/brands/star-model";
import EzgoPage from "@/pages/brands/ezgo";
import EzgoModelPage from "@/pages/brands/ezgo-model";
import TomberlinePage from "@/pages/brands/tomberline";
import TomberlineModelPage from "@/pages/brands/tomberline-model";
import YamahaPage from "@/pages/brands/yamaha";
import YamahaModelPage from "@/pages/brands/yamaha-model";
import BintelliPage from "@/pages/brands/bintelli";
import BintelliModelPage from "@/pages/brands/bintelli-model";
import CricketPage from "@/pages/brands/cricket";
import CricketModelPage from "@/pages/brands/cricket-model";
import StateLandingPage from "@/pages/states/state-landing";
import Locations from "@/pages/locations";
import DealershipPage from "@/pages/dealerships/dealership-page";
import PolicyPage from "@/pages/policy";
import TaxonomyArchive from "@/pages/catalog/taxonomy-archive";
import CountyPage from "@/pages/county-page";
import TownPage from "@/pages/town-page";
import CatalogAdmin from "@/pages/admin/catalog-admin";
import NotFound from "@/pages/not-found";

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
