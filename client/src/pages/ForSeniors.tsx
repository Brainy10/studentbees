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
        headline="Trusted Hands You Can Count On"
        subheadline="Kind, patient college students ready to assist you with everyday tasks around the home. No hassle, no contracts — just friendly, reliable service."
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
