import { Button } from "@/components/ui/button";
import { Hexagon, ArrowRight } from "lucide-react";

interface HeroSectionProps {
  headline?: string;
  subheadline?: string;
  audience?: "general" | "seniors" | "families";
}

export default function HeroSection({
  headline = "Student Help for Senior Needs",
  subheadline = "Reliable student help for household and outdoor tasks \u2014 for seniors and busy families.",
  audience = "general",
}: HeroSectionProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden" data-testid="section-hero">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/20" />
      <div className="absolute top-20 right-10 opacity-[0.06]">
        <Hexagon className="w-64 h-64 md:w-96 md:h-96" />
      </div>
      <div className="absolute bottom-10 left-5 opacity-[0.04]">
        <Hexagon className="w-48 h-48 md:w-72 md:h-72" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          {audience === "seniors" && (
            <span className="inline-block mb-4 text-sm font-medium text-primary bg-primary/10 px-4 py-1.5 rounded-full" data-testid="badge-audience">
              For Seniors
            </span>
          )}
          {audience === "families" && (
            <span className="inline-block mb-4 text-sm font-medium text-primary bg-primary/10 px-4 py-1.5 rounded-full" data-testid="badge-audience">
              For Families
            </span>
          )}

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight tracking-tight" data-testid="text-headline">
            {headline}
          </h1>
          <p className="mt-6 text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl" data-testid="text-subheadline">
            {subheadline}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              onClick={() => scrollTo("contact")}
              className="text-base px-8"
              data-testid="button-hero-request-help"
            >
              Request Help
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("become-a-bee")}
              className="text-base px-8"
              data-testid="button-hero-become-bee"
            >
              Become a Student Bee
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>Serving Santa Barbara</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span>Vetted student helpers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
