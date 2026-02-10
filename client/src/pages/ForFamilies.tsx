import HeroSection from "@/components/HeroSection";
import SectionTabs, { TabBar } from "@/components/SectionTabs";

export default function ForFamilies() {
  return (
    <div data-testid="page-for-families">
      <TabBar />
      <HeroSection
        audience="families"
        headline="Peace of Mind for Your Parents"
        subheadline="Arrange reliable student assistance for your mom or dad — even from miles away. We handle the details so you don't have to worry."
      />
      <SectionTabs audience="families" />
    </div>
  );
}
