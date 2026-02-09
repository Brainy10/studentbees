import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ServicesSection from "@/components/ServicesSection";
import TrustSection from "@/components/TrustSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div data-testid="page-home">
      <HeroSection />
      <HowItWorksSection />
      <ServicesSection />
      <TrustSection />
      <TestimonialsSection />
      <ServiceAreaSection />
      <FAQSection audience="general" />
      <ContactSection />
    </div>
  );
}
