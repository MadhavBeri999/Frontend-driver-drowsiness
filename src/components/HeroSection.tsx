import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Building2, User } from "lucide-react";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#0e1116]">

      {/* ================= SPLINE BACKGROUND ================= */}
      <div className="absolute inset-0 z-0 overflow-hidden">

        {/* 
          Oversized wrapper:
          - 130% size pushes watermark outside
          - Negative offsets re-center the car
        */}
        <div className="absolute w-[130%] h-[130%] -left-[15%] -top-[15%]">
          <spline-viewer
            url="https://prod.spline.design/SnSd7YdoJlQe7CcM/scene.splinecode"
            style={{
              width: "100%",
              height: "100%",
            }}
          />
        </div>
      </div>

      {/* ================= DARK / READABILITY OVERLAY ================= */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#1a1e26] via-[#1a1e26]/80 to-transparent pointer-events-none" />

      {/* ================= CONTENT ================= */}
      <div className="relative z-20 container mx-auto h-full px-4 lg:px-8 flex items-center pointer-events-none">

        <div className="flex flex-col gap-8 max-w-2xl pt-20 pointer-events-auto">

          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight text-white">
            <span className="text-[#36E7F7]">Chaukas</span>
          </h1>

          <p className="text-xl sm:text-2xl text-slate-300 font-light tracking-wide border-l-4 border-[#36E7F7] pl-4">
            Always on. Always watching.
          </p>

          <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-lg">
            AI-powered driver drowsiness detection system ensuring safety,
            accountability, and real-time alerts for transport companies
            and individual drivers.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              onClick={() => navigate("/login")}
              className="h-14 rounded-xl px-8 text-lg bg-[#36E7F7] text-black hover:bg-[#2dcce0] transition-all duration-300 shadow-[0_0_20px_rgba(54,231,247,0.3)]"
            >
              <Building2 className="w-5 h-5 mr-2" />
              Sign in as Company
            </Button>

            <Button
              onClick={() => navigate("/individual")}
              variant="outline"
              className="h-14 rounded-xl px-8 text-lg border-slate-600 text-slate-200 hover:bg-slate-800 hover:text-white backdrop-blur-sm"
            >
              <User className="w-5 h-5 mr-2" />
              Continue as Individual
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
