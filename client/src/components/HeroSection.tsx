import { Button } from "@/components/ui/button";
import { ArrowRight, Hexagon } from "lucide-react";
import { useGetStartedDialog } from "./GetStartedDialog";
import { useTabContext } from "./SectionTabs";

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
  const { openDialog } = useGetStartedDialog();
  const { setActiveTab } = useTabContext();

  return (
    <section className="relative overflow-hidden" data-testid="section-hero">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-background to-accent/15" />
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L50 17.5 L50 42.5 L30 55 L10 42.5 L10 17.5 Z' fill='none' stroke='%23000' stroke-width='1'/%3E%3C/svg%3E")`,
        backgroundSize: "60px 60px",
      }} />
      <div className="absolute top-16 right-8 opacity-[0.04]">
        <Hexagon className="w-48 h-48 md:w-80 md:h-80" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36 lg:py-44">
        <div className="max-w-3xl">
          {audience !== "general" && (
            <span className="inline-block mb-5 text-xs font-semibold tracking-widest uppercase text-primary bg-primary/10 px-4 py-2 rounded-full" data-testid="badge-audience">
              {audience === "seniors" ? "For Seniors" : "For Families"}
            </span>
          )}

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] tracking-tight" data-testid="text-headline">
            {headline}
          </h1>
          <p className="mt-7 text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl" data-testid="text-subheadline">
            {subheadline}
          </p>
          <p className="mt-3 text-sm sm:text-base font-medium text-primary" data-testid="text-hero-bundle">
            Bundle multiple tasks and save with our discounted bundle pricing.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              onClick={() => openDialog()}
              data-testid="button-hero-request-help"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setActiveTab("contact")}
              data-testid="button-hero-become-bee"
            >
              Become a Student Bee
            </Button>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground" data-testid="hero-social-proof">
            <div className="flex items-center gap-2.5" data-testid="proof-serving-area">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>Serving Santa Barbara County</span>
            </div>
            <div className="flex items-center gap-2.5" data-testid="proof-vetted">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span>Every student vetted & trained</span>
            </div>
            <div className="flex items-center gap-2.5" data-testid="proof-satisfaction">
              <div className="h-2 w-2 rounded-full bg-primary/60" />
              <span>Satisfaction guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
