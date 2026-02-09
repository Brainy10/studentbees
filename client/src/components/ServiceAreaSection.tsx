import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const serviceAreas = [
  "Santa Barbara",
  "Goleta",
  "Isla Vista",
  "Montecito",
  "Carpinteria",
];

export default function ServiceAreaSection() {
  return (
    <section className="py-16 md:py-20 border-t border-b" data-testid="section-service-area">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground" data-testid="text-service-area-title">Service Area</h3>
              <p className="text-sm text-muted-foreground">Currently serving</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-center md:justify-start" data-testid="service-area-list">
            {serviceAreas.map((area) => (
              <Badge key={area} variant="secondary" className="text-sm px-4 py-1.5" data-testid={`badge-area-${area.toLowerCase().replace(/\s+/g, "-")}`}>
                {area}
              </Badge>
            ))}
          </div>

          <p className="text-sm text-muted-foreground text-center md:text-left md:ml-auto">
            Expanding soon! Contact us if your area isn't listed.
          </p>
        </div>
      </div>
    </section>
  );
}
