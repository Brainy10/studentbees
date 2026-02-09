import { Hexagon } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-secondary text-secondary-foreground" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Hexagon className="h-6 w-6 text-primary fill-primary/20" />
              <span className="font-serif text-lg font-bold">Student Bees</span>
            </div>
            <p className="text-secondary-foreground/70 leading-relaxed text-sm">
              Student Help for Senior Needs. Connecting reliable college students with seniors and families in Santa Barbara.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-xs uppercase tracking-widest text-secondary-foreground/50">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: "How It Works", id: "how-it-works" },
                { label: "Services", id: "services" },
                { label: "FAQ", id: "faq" },
                { label: "Get Started", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-secondary-foreground/70 transition-colors"
                    data-testid={`link-footer-${link.id}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-xs uppercase tracking-widest text-secondary-foreground/50">Explore</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/for-seniors" className="text-sm text-secondary-foreground/70 transition-colors" data-testid="link-footer-for-seniors">
                  For Seniors
                </Link>
              </li>
              <li>
                <Link href="/for-families" className="text-sm text-secondary-foreground/70 transition-colors" data-testid="link-footer-for-families">
                  For Families
                </Link>
              </li>
            </ul>
            <p className="mt-6 text-sm text-secondary-foreground/50">
              Serving Santa Barbara, CA & surrounding areas
            </p>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 mt-12 pt-8 text-center">
          <p className="text-sm text-secondary-foreground/40">
            &copy; {new Date().getFullYear()} Student Bees. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
