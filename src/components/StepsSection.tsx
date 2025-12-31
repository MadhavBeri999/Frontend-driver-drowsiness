import { LogIn, Car, Scan, AlertTriangle, Database } from "lucide-react";

const steps = [
  {
    icon: LogIn,
    number: "01",
    title: "Sign In",
    description: "Login as a company or continue as an individual driver to get started.",
  },
  {
    icon: Car,
    number: "02",
    title: "Start Driving",
    description: "Begin your journey with the Chaukas system activated and monitoring.",
  },
  {
    icon: Scan,
    number: "03",
    title: "AI Monitors",
    description: "Our AI continuously analyzes driver state for signs of drowsiness.",
  },
  {
    icon: AlertTriangle,
    number: "04",
    title: "Alerts Triggered",
    description: "Immediate audio and visual alerts when drowsiness is detected.",
  },
  {
    icon: Database,
    number: "05",
    title: "Logs Stored",
    description: "All events are securely logged for accountability and analysis.",
  },
];

const StepsSection = () => {
  return (
    <section id="steps" className="py-24 lg:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Getting started with Chaukas is simple. Follow these steps to ensure safer journeys.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Connection Line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent hidden sm:block" />

          <div className="space-y-8 lg:space-y-12">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`relative flex items-start gap-6 lg:gap-12 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Step Number & Icon */}
                <div className="flex-shrink-0 relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-card border border-primary/30 flex items-center justify-center shadow-[0_0_20px_hsl(185_92%_59%_/_0.2)]">
                    <step.icon className="w-7 h-7 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <div className={`flex-1 pt-2 ${index % 2 === 1 ? "lg:text-right" : ""}`}>
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
                    Step {step.number}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground max-w-md">
                    {step.description}
                  </p>
                </div>

                {/* Spacer for desktop layout */}
                <div className="hidden lg:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
