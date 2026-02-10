import BecomeABeeForm from "./BecomeABeeForm";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-accent/40" data-testid="section-contact">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary" data-testid="label-contact">
            Join Our Team
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-contact-title">
            Become a Student Bee
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Want to earn money while making a real difference in your community? Apply to become a Student Bee.
          </p>
        </div>

        <BecomeABeeForm />
      </div>
    </section>
  );
}
