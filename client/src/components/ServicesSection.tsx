import { Card } from "@/components/ui/card";
import { Leaf, SprayCanIcon, Smartphone, ShoppingCart, Package, HeartHandshake } from "lucide-react";

const services = [
  {
    icon: Leaf,
    title: "Yardwork",
    description: "Lawn mowing, raking, weeding, watering, and light garden maintenance.",
    accent: "bg-green-600/10 text-green-700 dark:text-green-400",
  },
  {
    icon: SprayCanIcon,
    title: "Light Housekeeping",
    description: "Tidying up, vacuuming, dishes, laundry folding, and organizing.",
    accent: "bg-sky-600/10 text-sky-700 dark:text-sky-400",
  },
  {
    icon: Smartphone,
    title: "Tech Help",
    description: "Setting up devices, troubleshooting Wi-Fi, printing, and video calls.",
    accent: "bg-violet-600/10 text-violet-700 dark:text-violet-400",
  },
  {
    icon: ShoppingCart,
    title: "Errands",
    description: "Grocery shopping, pharmacy pickups, post office runs, and returns.",
    accent: "bg-amber-600/10 text-amber-700 dark:text-amber-400",
  },
  {
    icon: Package,
    title: "Moving Small Items",
    description: "Rearranging furniture, carrying boxes, seasonal storage swaps.",
    accent: "bg-rose-600/10 text-rose-700 dark:text-rose-400",
  },
  {
    icon: HeartHandshake,
    title: "Friendly Visits",
    description: "Companionship, reading together, walking the dog, or simply chatting over tea.",
    accent: "bg-primary/10 text-primary",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 bg-accent/40" data-testid="section-services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary" data-testid="label-services">
            Services
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-services-title">
            Ways We Can Help
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Everyday tasks handled by someone you can count on.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.title} className="p-6 hover-elevate transition-all" data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, "-")}`}>
              <div className={`w-12 h-12 rounded-md flex items-center justify-center mb-4 ${service.accent}`}>
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </Card>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed" data-testid="text-disclaimer">
          Student Bees handle everyday household and outdoor tasks — not medical care or heavy construction. Think of us as the helpful neighbor you always wished you had.
        </p>
      </div>
    </section>
  );
}
