import { Truck, Users, UserCircle, ClipboardCheck } from "lucide-react";

const teams = [
  {
    icon: Truck,
    title: "Transport Companies",
    description: "Manage entire fleets with centralized monitoring, ensuring all drivers operate safely and comply with regulations.",
  },
  {
    icon: Users,
    title: "Fleet Managers",
    description: "Get real-time insights into driver performance, receive instant alerts, and maintain comprehensive safety records.",
  },
  {
    icon: UserCircle,
    title: "Individual Drivers",
    description: "Personal safety monitoring with private alerts and driving behavior insights for independent operators.",
  },
  {
    icon: ClipboardCheck,
    title: "Safety & Compliance Teams",
    description: "Access detailed reports, audit trails, and compliance documentation for regulatory requirements.",
  },
];

const TeamsSection = () => {
  return (
    <section id="teams" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Built for <span className="text-gradient">Your Team</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Whether you're a large fleet operator or an individual driver, Chaukas adapts to your needs.
          </p>
        </div>

        {/* Teams Grid */}
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {teams.map((team, index) => (
            <div
              key={team.title}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-card to-secondary/30 border border-border/50 hover:border-primary/40 transition-all duration-500"
            >
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-[100px] rounded-tr-2xl" />
              
              {/* Icon */}
              <div className="relative w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <team.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {team.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {team.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute -right-1/4 top-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-gradient-radial from-primary/5 to-transparent rounded-full blur-3xl" />
    </section>
  );
};

export default TeamsSection;
