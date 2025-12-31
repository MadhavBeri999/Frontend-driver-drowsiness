import React, { useEffect, useState } from "react";
import Spline from "@splinetool/react-spline";
import { ChevronRight } from "lucide-react"; // Optional for skip button

interface SplashScreenProps {
  onFinish?: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 1. Progress Bar Logic (matches the 5-second timer)
    const interval = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 1 : 100));
    }, 50); // Updates every 50ms to reach 100 in 5 seconds

    // 2. Auto-finish after 5 seconds
    const timer = setTimeout(() => {
      onFinish?.();
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[9999] bg-[#0e1116] flex flex-col items-center justify-between py-12 px-6 overflow-hidden">

      {/* TOP: Branding (Matching your forms) */}
      <div className="flex flex-col items-center space-y-3 animate-in fade-in slide-in-from-top duration-1000">
        <div className="flex items-center gap-3">
          {/* Your Shield Logo */}
          <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="#36E7F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <h1 className="text-4xl font-bold tracking-tighter text-white">
            Chaukas
          </h1>
        </div>
        <div className="h-[1px] w-12 bg-[#36E7F7]" />
        <p className="text-[#36E7F7] text-xs font-mono uppercase tracking-[0.3em]">
          Initializing Safety Systems
        </p>
      </div>

      {/* CENTER: The 3D Spline Scene */}
      <div className="relative w-full h-[50vh] flex items-center justify-center scale-110 lg:scale-125">
        <Spline
          scene="https://prod.spline.design/OiIrvyxln07EOr0Q/scene.splinecode"
          className="w-full h-full"
        />
      </div>

      {/* BOTTOM: Progress & Skip */}
      <div className="w-full max-w-sm flex flex-col items-center space-y-8">

        {/* Progress Bar Container */}
        <div className="w-full space-y-3">
          <div className="flex justify-between text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            <span>System Check</span>
            <span>{progress}%</span>
          </div>
          <div className="h-[2px] w-full bg-slate-900 overflow-hidden rounded-full">
            <div
              className="h-full bg-[#36E7F7] shadow-[0_0_10px_#36E7F7] transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Skip Button */}
        <button
          onClick={onFinish}
          className="group flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-medium"
        >
          Skip Intro
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#36E7F7]/5 blur-[120px] rounded-full pointer-events-none" />
    </div>
  );
};

export default SplashScreen;