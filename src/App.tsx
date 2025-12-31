import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import SplashScreen from "@/components/SplashScreen";
import Landing from "@/pages/Landing";
import Individual from "@/pages/Individual";
import CompanyLogin from "@/pages/CompanyLogin";
import CompanyUserRegistration from "@/pages/CompanyUserRegistration";
import CompanyEmergencyContact from "@/pages/CompanyEmergencyContact";
import { DetectionDashboard } from "@/components/DetectionDashboard";
// ✅ ADD THIS
import NotFound from "@/pages/NotFound";
import LiveLocationWidget from "@/components/LiveLocationWidget";
import { HelmetProvider } from "react-helmet-async";

const queryClient = new QueryClient();

const App = () => {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />


        {showSplash ? (
          <SplashScreen onFinish={() => setShowSplash(false)} />
        ) : (
          <HelmetProvider>
            <BrowserRouter>
              <Routes>
                {/* PUBLIC ROUTES (UNCHANGED) */}

                <Route path="/" element={<Landing />} />
                <Route path="/individual" element={<Individual />} />
                <Route path="/login" element={<CompanyLogin />} />

                {/* COMPANY FLOW */}
                <Route
                  path="/company-user-registration"
                  element={<CompanyUserRegistration />}
                />
                <Route
                  path="/company-contact-registration"
                  element={<CompanyEmergencyContact />}
                />

                {/* ✅ FINAL DESTINATION */}
                <Route
                  path="/company-dashboard"
                  element={
                    <DetectionDashboard
                      onBack={() => window.history.back()}
                      userName="Driver"

                    />
                  }
                />


                {/* FALLBACK */}
                <Route path="*" element={<NotFound />} />

              </Routes>
              <LiveLocationWidget />
            </BrowserRouter>
          </HelmetProvider>
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
