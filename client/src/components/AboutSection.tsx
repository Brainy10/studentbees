import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Hexagon } from "lucide-react";

const founders = [
  {
    name: "Your Name",
    role: "Co-Founder & CEO",
    initials: "YN",
    bio: "Add your bio here — your background, what inspired you to start Student Bees, and what drives you every day.",
  },
  {
    name: "Co-Founder Name",
    role: "Co-Founder & COO",
    initials: "CF",
    bio: "Add your co-founder's bio here — their background, expertise, and role in building Student Bees.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32" data-testid="section-about">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary" data-testid="label-about">
            About Us
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-about-title">
            The Story Behind Student Bees
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            We started Student Bees because we saw two communities that could genuinely support each other.
          </p>
        </div>

        <Card className="p-6 sm:p-10 mb-12" data-testid="card-origin-story">
          <div className="flex items-center gap-3 mb-6">
            <Hexagon className="w-8 h-8 text-primary fill-primary/20 shrink-0" />
            <h3 className="text-xl font-serif font-bold text-foreground">Our Origin Story</h3>
          </div>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Add your origin story here. Talk about how the idea for Student Bees came about — maybe a personal experience
              watching a grandparent struggle with everyday tasks, or seeing college students eager to earn money and give back
              to their community.
            </p>
            <p>
              Share the moment it clicked — the realization that connecting seniors and families with trustworthy college students
              could make a real difference for both sides.
            </p>
            <p>
              Describe your journey from that first idea to where Student Bees is today. What challenges did you face? What
              milestones are you most proud of? What keeps you going?
            </p>
          </div>
        </Card>

        <h3 className="text-2xl font-serif font-bold text-foreground text-center mb-8" data-testid="text-meet-founders">
          Meet the Founders
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {founders.map((founder) => (
            <Card key={founder.name} className="p-6 text-center" data-testid={`card-founder-${founder.initials.toLowerCase()}`}>
              <Avatar className="w-20 h-20 mx-auto mb-4 text-lg">
                <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xl">
                  {founder.initials}
                </AvatarFallback>
              </Avatar>
              <h4 className="text-lg font-semibold text-foreground" data-testid={`text-founder-name-${founder.initials.toLowerCase()}`}>
                {founder.name}
              </h4>
              <p className="text-sm text-primary font-medium mb-3">{founder.role}</p>
              <p className="text-muted-foreground leading-relaxed text-sm">{founder.bio}</p>
            </Card>
          ))}
        </div>

        <Card className="p-6 sm:p-8 mt-12 text-center bg-accent/40" data-testid="card-mission">
          <h3 className="text-xl font-serif font-bold text-foreground mb-4">Our Mission</h3>
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            To create meaningful connections between generations — giving seniors and families reliable, affordable
            everyday assistance while providing college students with flexible, purpose-driven work.
          </p>
        </Card>
      </div>
    </section>
  );
}
