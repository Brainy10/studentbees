import HeroSection from "@/components/HeroSection";
import SectionTabs from "@/components/SectionTabs";

export default function ForSeniors() {
  return (
    <div data-testid="page-for-seniors">
      <HeroSection
        audience="seniors"
        headline="Trusted Hands You Can Count On"
        subheadline="Kind, patient college students ready to assist you with everyday tasks around the home. No hassle, no contracts — just friendly, reliable service."
      />
      <SectionTabs audience="seniors" />
    </div>
  );
}
