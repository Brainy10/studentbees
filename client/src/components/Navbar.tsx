import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Hexagon } from "lucide-react";
import { useTabContext, SectionTab } from "./SectionTabs";

const sectionLinks: { label: string; tab: SectionTab }[] = [
  { label: "How It Works", tab: "how-it-works" },
  { label: "Services", tab: "services" },
  { label: "Trust & Safety", tab: "trust" },
  { label: "FAQ", tab: "faq" },
];

const routeLinks = [
  { label: "For Seniors", href: "/for-seniors" },
  { label: "For Families", href: "/for-families" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  const { activeTab, setActiveTab } = useTabContext();

  const isLandingPage = location === "/" || location === "/for-seniors" || location === "/for-families";

  const handleTabClick = (tab: SectionTab) => {
    setMobileOpen(false);
    if (isLandingPage) {
      setActiveTab(tab);
    } else {
      window.location.href = `/#${tab}`;
    }
  };

  const handleContactClick = () => {
    setMobileOpen(false);
    if (isLandingPage) {
      setActiveTab("contact");
    } else {
      window.location.href = "/#contact";
    }
  };

  const isActive = (href: string) => location === href;

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          <Link href="/" className="flex items-center gap-2.5 shrink-0" data-testid="link-home">
            <Hexagon className="h-7 w-7 text-primary fill-primary/20" />
            <span className="font-serif text-xl font-bold text-foreground tracking-tight">Student Bees</span>
          </Link>

          <div className="hidden lg:flex items-center gap-0.5 flex-wrap">
            {sectionLinks.map((link) => (
              <button
                key={link.tab}
                onClick={() => handleTabClick(link.tab)}
                className={`px-3 py-2 text-sm font-medium transition-colors rounded-md hover-elevate ${
                  activeTab === link.tab ? "text-primary" : "text-muted-foreground"
                }`}
                data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {link.label}
              </button>
            ))}
            {routeLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium transition-colors rounded-md hover-elevate ${isActive(link.href) ? "text-primary" : "text-muted-foreground"}`}
                data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={handleContactClick}
              className="hidden sm:inline-flex"
              data-testid="button-request-help-nav"
            >
              Get Started
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-testid="button-mobile-menu"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>

      <div
        className={`lg:hidden border-t bg-background overflow-hidden transition-all duration-300 ease-in-out ${mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 border-t-0"}`}
      >
        <div className="px-4 py-4 space-y-1">
          {sectionLinks.map((link) => (
            <button
              key={link.tab}
              onClick={() => handleTabClick(link.tab)}
              className={`block w-full text-left px-3 py-3 text-base font-medium transition-colors rounded-md hover-elevate ${
                activeTab === link.tab ? "text-primary" : "text-muted-foreground"
              }`}
              data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {link.label}
            </button>
          ))}
          {routeLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-3 text-base font-medium transition-colors rounded-md hover-elevate ${isActive(link.href) ? "text-primary" : "text-muted-foreground"}`}
              data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2">
            <Button onClick={handleContactClick} className="w-full" data-testid="button-request-help-mobile">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
