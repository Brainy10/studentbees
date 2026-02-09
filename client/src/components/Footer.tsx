import { Hexagon } from "lucide-react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";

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
            <div className="flex items-center gap-2 mb-4">
              <Hexagon className="h-6 w-6 text-primary fill-primary/20" />
              <span className="font-serif text-lg font-bold">Student Bees</span>
            </div>
            <p className="text-secondary-foreground/70 leading-relaxed text-sm">
              Student Help for Senior Needs. Connecting reliable college students with seniors and families who need a helping hand.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "How It Works", id: "how-it-works" },
                { label: "Services", id: "services" },
                { label: "FAQ", id: "faq" },
                { label: "Request Help", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                    data-testid={`link-footer-${link.id}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Connect</h4>
            <div className="flex gap-3 mb-6">
              <a href="#" className="w-9 h-9 rounded-md bg-secondary-foreground/10 flex items-center justify-center hover:bg-secondary-foreground/20 transition-colors" data-testid="link-facebook">
                <SiFacebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-md bg-secondary-foreground/10 flex items-center justify-center hover:bg-secondary-foreground/20 transition-colors" data-testid="link-instagram">
                <SiInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-md bg-secondary-foreground/10 flex items-center justify-center hover:bg-secondary-foreground/20 transition-colors" data-testid="link-twitter">
                <SiX className="w-4 h-4" />
              </a>
            </div>
            <p className="text-sm text-secondary-foreground/70">
              Serving Santa Barbara, CA
            </p>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 mt-12 pt-8 text-center">
          <p className="text-sm text-secondary-foreground/50">
            &copy; {new Date().getFullYear()} Student Bees. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
