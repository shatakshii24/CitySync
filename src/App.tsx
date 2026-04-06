import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import AIAssistant from "@/components/AIAssistant";
import Index from "./pages/Index.tsx";
import MetroPassPage from "./pages/MetroPassPage.tsx";
import TrafficPage from "./pages/TrafficPage.tsx";
import AirQualityPage from "./pages/AirQualityPage.tsx";
import EVChargingPage from "./pages/EVChargingPage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/metro-pass" element={<MetroPassPage />} />
          <Route path="/traffic" element={<TrafficPage />} />
          <Route path="/air-quality" element={<AirQualityPage />} />
          <Route path="/ev-charging" element={<EVChargingPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <AIAssistant />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
