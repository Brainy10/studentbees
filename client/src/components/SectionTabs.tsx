import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { Lightbulb, Wrench, ShieldCheck, MessageCircle, HelpCircle, Mail, Users } from "lucide-react";
import HowItWorksSection from "./HowItWorksSection";
import ServicesSection from "./ServicesSection";
import TrustSection from "./TrustSection";
import TestimonialsSection from "./TestimonialsSection";
import FAQSection from "./FAQSection";
import ContactSection from "./ContactSection";
import ServiceAreaSection from "./ServiceAreaSection";
import AboutSection from "./AboutSection";

export type SectionTab = "how-it-works" | "services" | "trust" | "testimonials" | "faq" | "contact" | "about";

interface TabContextType {
  activeTab: SectionTab;
  setActiveTab: (tab: SectionTab) => void;
}

const TabContext = createContext<TabContextType>({
  activeTab: "how-it-works",
  setActiveTab: () => {},
});

export function useTabContext() {
  return useContext(TabContext);
}

const tabs: { id: SectionTab; label: string; icon: typeof Lightbulb }[] = [
  { id: "how-it-works", label: "How It Works", icon: Lightbulb },
  { id: "services", label: "What We Offer", icon: Wrench },
  { id: "trust", label: "Trust & Safety", icon: ShieldCheck },
  { id: "testimonials", label: "What People Are Saying", icon: MessageCircle },
  { id: "faq", label: "FAQ", icon: HelpCircle },
  { id: "about", label: "About", icon: Users },
  { id: "contact", label: "Join Us", icon: Mail },
];

interface SectionTabsProps {
  audience?: "general" | "seniors" | "families";
  children?: React.ReactNode;
}

export function SectionTabsProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState<SectionTab>("how-it-works");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as SectionTab;
    const validTabs: SectionTab[] = ["how-it-works", "services", "trust", "testimonials", "faq", "contact", "about"];
    if (validTabs.includes(hash)) {
      setActiveTab(hash);
    }
  }, []);

  const handleSetTab = useCallback((tab: SectionTab) => {
    setActiveTab(tab);
    window.history.replaceState(null, "", `#${tab}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <TabContext.Provider value={{ activeTab, setActiveTab: handleSetTab }}>
      {children}
    </TabContext.Provider>
  );
}

export function TabBar() {
  const { activeTab, setActiveTab } = useTabContext();

  return (
    <div className="sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b" data-testid="tab-bar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors shrink-0 ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
                data-testid={`tab-${tab.id}`}
              >
                <tab.icon className="w-4 h-4 hidden sm:block" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function TabContent({ audience = "general" }: SectionTabsProps) {
  const { activeTab } = useTabContext();

  return (
    <div className="min-h-[60vh]">
      {activeTab === "how-it-works" && <HowItWorksSection />}
      {activeTab === "services" && (
        <>
          <ServicesSection />
          <ServiceAreaSection />
        </>
      )}
      {activeTab === "trust" && <TrustSection />}
      {activeTab === "testimonials" && <TestimonialsSection />}
      {activeTab === "faq" && <FAQSection audience={audience} />}
      {activeTab === "about" && <AboutSection />}
      {activeTab === "contact" && <ContactSection />}
    </div>
  );
}

export default function SectionTabs({ audience = "general" }: SectionTabsProps) {
  return (
    <div data-testid="section-tabs">
      <TabContent audience={audience} />
    </div>
  );
}
