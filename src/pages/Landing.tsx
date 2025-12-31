// src/pages/Landing.tsx
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import TeamsSection from "@/components/TeamsSection";
import StepsSection from "@/components/StepsSection";
import WhySection from "@/components/WhySection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Landing = () => {
  return (
    <>
      <Helmet>
        <title>Chaukas - AI-Powered Driver Drowsiness Alert System</title>
        <meta
          name="description"
          content="Chaukas is an AI-powered driver drowsiness detection system ensuring safety, accountability, and real-time alerts for transport companies and individual drivers."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <FeaturesSection />
          <TeamsSection />
          <StepsSection />
          <WhySection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Landing;
