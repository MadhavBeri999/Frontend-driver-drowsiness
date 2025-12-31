import { Brain, Bell, Shield, LayoutDashboard, Link2, Eye } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Detection",
    description: "Advanced machine learning algorithms analyze driver behavior in real-time to detect signs of drowsiness with high accuracy.",
  },
  {
    icon: Bell,
    title: "Real-Time Alerts",
    description: "Instant audio and visual alerts when drowsiness is detected, ensuring immediate driver awareness and action.",
  },
  {
    icon: Shield,
    title: "Secure Alert Logging",
    description: "All drowsiness events are securely logged with timestamps, providing accountability and compliance records.",
  },
  {
    icon: LayoutDashboard,
    title: "Company Dashboard",
    description: "Fleet managers get comprehensive oversight with driver tracking, analytics, and performance monitoring.",
  },
  {
    icon: Eye,
    title: "Driver Tracking",
    description: "Monitor driver status across your entire fleet with real-time updates and historical data analysis.",
  },
  {
    icon: Link2,
    title: "Blockchain Logs",
    description: "Future-ready with immutable blockchain-based logging for tamper-proof audit trails and legal compliance.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 lg:py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-background to-background" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Powerful <span className="text-gradient">Features</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Cutting-edge technology designed to keep drivers safe and companies compliant.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-6 lg:p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_30px_hsl(185_92%_59%_/_0.1)]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
