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
        headline="Because You Can't Always Be There"
        subheadline="Arrange reliable, vetted student help for Mom or Dad from anywhere. We handle the details, you keep the peace of mind."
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
