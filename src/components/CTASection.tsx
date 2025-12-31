import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield } from "lucide-react";

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section id="contact" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/30 via-background to-background" />
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mx-auto mb-8 animate-float">
            <Shield className="w-10 h-10 text-primary" />
          </div>

          {/* Content */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Make Your Fleet{" "}
            <span className="text-gradient">Safer</span>?
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
            Join hundreds of transport companies and individual drivers who trust
            Chaukas for their safety needs. Get started today and experience the
            future of driver monitoring.
          </p>

          {/* CTA Button */}
          <Button
            onClick={() => navigate("/login")}
            className="group h-14 rounded-xl px-10 text-lg bg-primary text-primary-foreground font-semibold animate-pulse-glow hover:scale-[1.02]"
          >
            Get Started with Chaukas
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>


        </div>
      </div>
    </section>
  );
};

export default CTASection;
