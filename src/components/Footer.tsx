import Link from "next/link";
import { Phone, Mail, MapPin, Printer } from "lucide-react";

const productLinks = [
  { href: "/driveway-gates", label: "Driveway Gates" },
  { href: "/fencing", label: "Fencing" },
  { href: "/railings", label: "Railings" },
  { href: "/gate-openers", label: "Gate Openers" },
  { href: "/access-control", label: "Access Control" },
];

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/contact", label: "Request a Quote" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company info */}
          <div>
            <h3
              className="text-2xl font-bold text-white mb-1"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Gates <span className="text-gold">N</span> Fences
            </h3>
            <p className="text-xs uppercase tracking-[0.2em] text-gold-light/70 mb-4">
              L.A. Ornamental &amp; Rack Corp
            </p>
            <p className="text-sm leading-relaxed text-white/60">
              Miami&apos;s premier custom ornamental gate and fence manufacturer
              with over 35 years of craftsmanship excellence.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Products
            </h4>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:305-696-0419"
                  className="flex items-start gap-3 text-sm text-white/60 hover:text-gold transition-colors"
                >
                  <Phone className="h-4 w-4 mt-0.5 shrink-0 text-gold/70" />
                  305-696-0419
                </a>
              </li>
              <li>
                <span className="flex items-start gap-3 text-sm text-white/60">
                  <Printer className="h-4 w-4 mt-0.5 shrink-0 text-gold/70" />
                  305-696-0461 (Fax)
                </span>
              </li>
              <li>
                <a
                  href="mailto:LAOrnamental@Aol.com"
                  className="flex items-start gap-3 text-sm text-white/60 hover:text-gold transition-colors"
                >
                  <Mail className="h-4 w-4 mt-0.5 shrink-0 text-gold/70" />
                  LAOrnamental@Aol.com
                </a>
              </li>
              <li>
                <span className="flex items-start gap-3 text-sm text-white/60">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-gold/70" />
                  3708 N.W. 82nd Street, Miami, FL 33147
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; 2004&ndash;{new Date().getFullYear()} L.A. Ornamental &amp;
            Rack Corp. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Custom Gates &amp; Fences &bull; Miami, Florida
          </p>
        </div>
      </div>
    </footer>
  );
}
