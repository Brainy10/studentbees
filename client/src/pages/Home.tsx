import HeroSection from "@/components/HeroSection";
import SectionTabs, { TabBar } from "@/components/SectionTabs";

export default function Home() {
  return (
    <div data-testid="page-home">
      <TabBar />
      <HeroSection />
      <SectionTabs audience="general" />
    </div>
  );
}
