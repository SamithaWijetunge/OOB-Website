import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Customizer from "./pages/Customizer";
import NoveltyProjects from "./pages/NoveltyProjects";
import MobileSolutions from "./pages/MobileSolutions";
import OfficeSpaces from "./pages/OfficeSpaces";
import Restaurants from "./pages/Restaurants";
import SiteSpecific from "./pages/SiteSpecific";
import Warehouse from "./pages/Warehouse";
import Storage from "./pages/Storage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={true}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/customizer" element={<Customizer />} />
            <Route path="/services/novelty-projects" element={<NoveltyProjects />} />
            <Route path="/services/mobile-solutions" element={<MobileSolutions />} />
            <Route path="/services/office-spaces" element={<OfficeSpaces />} />
            <Route path="/services/restaurants-cafes" element={<Restaurants />} />
            <Route path="/services/site-specific" element={<SiteSpecific />} />
            <Route path="/services/warehouse" element={<Warehouse />} />
            <Route path="/services/storage" element={<Storage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
