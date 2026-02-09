import { Card } from "@/components/ui/card";
import { Shield, UserCheck, GraduationCap, PhoneCall } from "lucide-react";

const trustItems = [
  {
    icon: UserCheck,
    title: "Student Vetting",
    description: "Every Student Bee is interviewed and their identity is verified before joining our team.",
  },
  {
    icon: Shield,
    title: "References Available",
    description: "We collect and review personal and academic references. Background checks available upon request.",
  },
  {
    icon: GraduationCap,
    title: "Task Training",
    description: "Students receive orientation on senior-friendly communication, safety awareness, and task best practices.",
  },
  {
    icon: PhoneCall,
    title: "Satisfaction Follow-Up",
    description: "After every visit, we check in to make sure you're happy with the work. Your feedback shapes our service.",
  },
];

export default function TrustSection() {
  return (
    <section id="trust" className="py-24 md:py-32" data-testid="section-trust">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary" data-testid="label-trust">
            Safety First
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-trust-title">
            Your Safety, Our Promise
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Every Student Bee is vetted, trained, and held accountable.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {trustItems.map((item) => (
            <Card key={item.title} className="p-6 flex gap-4" data-testid={`trust-item-${item.title.toLowerCase().replace(/\s+/g, "-")}`}>
              <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
