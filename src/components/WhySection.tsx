import { Shield, Zap, Lock, TrendingUp } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Proven Safety",
    stat: "99.2%",
    description: "Drowsiness detection accuracy",
  },
  {
    icon: Zap,
    title: "Instant Response",
    stat: "<100ms",
    description: "Alert trigger latency",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    stat: "256-bit",
    description: "End-to-end encryption",
  },
  {
    icon: TrendingUp,
    title: "Reduced Incidents",
    stat: "73%",
    description: "Fewer drowsiness-related events",
  },
];

const WhySection = () => {
  return (
    <section id="why" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Why Choose <span className="text-gradient">Chaukas</span>?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Built on cutting-edge AI technology and designed for real-world 
              conditions, Chaukas delivers unmatched reliability in driver 
              safety monitoring. Our system is trusted by leading transport 
              companies worldwide.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-foreground">Real-time monitoring with minimal latency</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-foreground">Works in all lighting conditions</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-foreground">Easy integration with existing systems</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-foreground">24/7 support and continuous updates</span>
              </div>
            </div>
          </div>

          {/* Right Stats Grid */}
          <div className="grid grid-cols-2 gap-4 lg:gap-6">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/40 transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">
                  {reason.stat}
                </div>
                <div className="text-sm text-muted-foreground">
                  {reason.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute -left-1/4 top-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-gradient-radial from-primary/5 to-transparent rounded-full blur-3xl" />
    </section>
  );
};

export default WhySection;
