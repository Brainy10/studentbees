import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Hexagon, HelpCircle, Mail } from "lucide-react";
import { useGetStartedDialog } from "./GetStartedDialog";
import { useTabContext } from "./SectionTabs";

const routeLinks = [
  { label: "For Seniors", href: "/for-seniors" },
  { label: "For Families", href: "/for-families" },
];

const menuSections = [
  { id: "faq" as const, label: "FAQ", icon: HelpCircle },
  { id: "contact" as const, label: "Join Us", icon: Mail },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();
  const { openDialog } = useGetStartedDialog();
  const { setActiveTab } = useTabContext();

  const isActive = (href: string) => location === href;
  const isLandingPage = location === "/" || location === "/for-seniors" || location === "/for-families";

  const handleSectionClick = (id: "faq" | "contact") => {
    setMobileOpen(false);
    if (!isLandingPage) {
      window.location.href = `/#${id}`;
    } else {
      setActiveTab(id);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          <Link href="/" className="flex items-center gap-2.5 shrink-0" data-testid="link-home">
            <Hexagon className="h-7 w-7 text-primary fill-primary/20" />
            <span className="font-serif text-xl font-bold text-foreground tracking-tight">Student Bees</span>
          </Link>

          <div className="hidden lg:flex items-center gap-0.5 flex-wrap">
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
              onClick={() => openDialog()}
              className="hidden sm:inline-flex"
              data-testid="button-get-started-nav"
            >
              Get Started
            </Button>
            <Button
              size="icon"
              variant="ghost"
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
        className={`border-t bg-background overflow-hidden transition-all duration-300 ease-in-out ${mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 border-t-0"}`}
      >
        <div className="px-4 py-4 space-y-1">
          <div className="lg:hidden">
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
          </div>
          {menuSections.map((section) => (
            <button
              key={section.id}
              onClick={() => handleSectionClick(section.id)}
              className="flex items-center gap-3 w-full px-3 py-3 text-base font-medium text-muted-foreground transition-colors rounded-md hover-elevate text-left"
              data-testid={`link-menu-${section.id}`}
            >
              <section.icon className="w-5 h-5" />
              {section.label}
            </button>
          ))}
          <div className="pt-2 sm:hidden">
            <Button onClick={() => { setMobileOpen(false); openDialog(); }} className="w-full" data-testid="button-get-started-mobile">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
