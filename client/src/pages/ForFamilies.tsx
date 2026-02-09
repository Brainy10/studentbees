import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ServicesSection from "@/components/ServicesSection";
import TrustSection from "@/components/TrustSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import ContactSection from "@/components/ContactSection";

export default function ForFamilies() {
  return (
    <div data-testid="page-for-families">
      <HeroSection
        audience="families"
        headline="Peace of Mind for Your Parents"
        subheadline="Arrange reliable student assistance for your mom or dad — even from miles away. We handle the details so you don't have to worry."
      />
      <HowItWorksSection />
      <ServicesSection />
      <TrustSection />
      <TestimonialsSection />
      <ServiceAreaSection />
      <FAQSection audience="families" />
      <ContactSection />
    </div>
  );
}
