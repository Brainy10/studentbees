import { Card } from "@/components/ui/card";
import { MessageSquare, Users, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Tell Us What You Need",
    description: "Fill out a quick form or call us. Select one task or bundle multiple tasks together for discounted pricing.",
    step: "1",
  },
  {
    icon: Users,
    title: "We Match You with a Student Bee",
    description: "We pair you with a reliable, vetted college student based on skills, availability, and proximity.",
    step: "2",
  },
  {
    icon: CheckCircle,
    title: "Get It Done Safely",
    description: "Your Student Bee arrives on time, completes the job, and we follow up to make sure you're satisfied.",
    step: "3",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 md:py-32" data-testid="section-how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary" data-testid="label-how-it-works">
            How It Works
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-how-it-works-title">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Getting started is simple. Three easy steps to reliable assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-20 left-[20%] right-[20%] h-px bg-border" />

          {steps.map((step) => (
            <Card key={step.step} className="relative p-8 text-center" data-testid={`card-step-${step.step}`}>
              <div className="relative mx-auto mb-6 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <step.icon className="w-7 h-7 text-primary" />
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                  {step.step}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
