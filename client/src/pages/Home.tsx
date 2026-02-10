import HeroSection from "@/components/HeroSection";
import SectionTabs from "@/components/SectionTabs";

export default function Home() {
  return (
    <div data-testid="page-home">
      <HeroSection />
      <SectionTabs audience="general" />
    </div>
  );
}
