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
import StateLandingPage from "@/pages/states/state-landing";
import Locations from "@/pages/locations";
import DealershipPage from "@/pages/dealerships/dealership-page";
import PolicyPage from "@/pages/policy";
import TaxonomyArchive from "@/pages/catalog/taxonomy-archive";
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
