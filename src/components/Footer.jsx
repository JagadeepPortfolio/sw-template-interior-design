import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-secondary border-t border-border-subtle">
      <div className="container py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-display text-cream text-2xl tracking-[0.15em]">
              VERSO
            </Link>
            <p className="mt-4 text-text-secondary text-sm leading-relaxed max-w-xs">
              Architecture-led interior design studio in Gachibowli, Hyderabad.
              Spaces designed around how you actually live.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-accent text-xs tracking-[0.12em] uppercase text-copper mb-5">
              Studio
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/process", label: "Our Process" },
                { href: "/before-after", label: "Before & After" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary text-sm hover:text-copper transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-accent text-xs tracking-[0.12em] uppercase text-copper mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Full Home Interiors",
                "Modular Kitchen",
                "Living & Dining",
                "Bedroom & Wardrobe",
                "Commercial Interiors",
              ].map((service) => (
                <li key={service}>
                  <span className="text-text-secondary text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact — NAP block */}
          <div>
            <h4 className="font-accent text-xs tracking-[0.12em] uppercase text-copper mb-5">
              Contact
            </h4>
            <address className="not-italic space-y-3 text-sm text-text-secondary">
              <p>
                2nd Floor, Skyview Towers,
                <br />
                Gachibowli, Hyderabad 500032
              </p>
              <p>
                <a
                  href="tel:+919876543210"
                  className="hover:text-copper transition-colors duration-300"
                >
                  +91 98765 43210
                </a>
              </p>
              <p>
                <a
                  href="mailto:hello@versodesignstudio.in"
                  className="hover:text-copper transition-colors duration-300"
                >
                  hello@versodesignstudio.in
                </a>
              </p>
              <p>Mon – Sat, 10:00 AM – 7:00 PM</p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border-subtle flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-xs">
            © {new Date().getFullYear()} Verso Design Studio. All rights reserved.
          </p>
          <a
            href="https://www.instagram.com/versodesignstudio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted text-xs hover:text-copper transition-colors duration-300"
          >
            Instagram →
          </a>
        </div>
      </div>
    </footer>
  );
}
