import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Margaret T.",
    role: "Senior, Santa Barbara",
    quote: "My Student Bee, Jake, comes every Thursday to help with the yard. He's polite, always on time, and I actually look forward to our chats. It's been a blessing.",
    initials: "MT",
  },
  {
    name: "David K.",
    role: "Son, arranging help for his mother",
    quote: "I live two hours away and couldn't always be there for Mom. Student Bees gave me peace of mind. The students are respectful and check in after every visit.",
    initials: "DK",
  },
  {
    name: "Susan R.",
    role: "Senior, Goleta",
    quote: "I needed help setting up my new tablet so I could video-call my grandchildren. My Student Bee was patient and taught me step by step. Now I call them every Sunday!",
    initials: "SR",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 bg-accent/40" data-testid="section-testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary" data-testid="label-testimonials">
            Testimonials
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-testimonials-title">
            What People Are Saying
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Real stories from the people we serve.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <Card key={t.name} className="p-8 flex flex-col" data-testid={`card-testimonial-${t.initials}`}>
              <div className="flex gap-0.5 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary/70 text-primary/70" />
                ))}
              </div>
              <blockquote className="font-serif italic text-foreground leading-loose mb-8 flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                <Avatar>
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                    {t.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-sm">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
