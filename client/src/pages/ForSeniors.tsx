import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ServicesSection from "@/components/ServicesSection";
import TrustSection from "@/components/TrustSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import ContactSection from "@/components/ContactSection";

export default function ForSeniors() {
  return (
    <div data-testid="page-for-seniors">
      <HeroSection
        audience="seniors"
        headline="Friendly Help, Right When You Need It"
        subheadline="Kind, patient college students who show up on time, treat your home with care, and brighten your day. No contracts, no hassle."
      />
      <HowItWorksSection />
      <ServicesSection />
      <TrustSection />
      <TestimonialsSection />
      <ServiceAreaSection />
      <FAQSection audience="seniors" />
      <ContactSection />
    </div>
  );
}
