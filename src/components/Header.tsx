"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/driveway-gates", label: "Driveway Gates" },
  { href: "/fencing", label: "Fencing" },
  { href: "/railings", label: "Railings" },
  { href: "/gate-openers", label: "Gate Openers" },
  { href: "/access-control", label: "Access Control" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal/95 backdrop-blur-md border-b border-gold/20">
      {/* Top bar */}
      <div className="bg-charcoal-light px-4 py-1.5 text-center text-sm text-gold-light hidden md:block">
        <span>35+ Years of Craftsmanship — Miami&apos;s Premier Custom Gate &amp; Fence Manufacturer</span>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex flex-col" aria-label="Gates N Fences Home">
          <span
            className="text-2xl font-bold tracking-wide text-white"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Gates <span className="text-gold">N</span> Fences
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-gold-light/80">
            L.A. Ornamental Corp
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-gold rounded-md hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:305-696-0419"
            className="flex items-center gap-2 text-sm text-white/90 hover:text-gold transition-colors"
          >
            <Phone className="h-4 w-4" />
            <span>305-696-0419</span>
          </a>
          <Link
            href="/contact"
            className="rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-charcoal transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-charcoal border-t border-gold/20 overflow-hidden"
          >
            <div className="flex flex-col px-4 py-4 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-white/80 hover:text-gold hover:bg-white/5 rounded-md transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <hr className="border-gold/20 my-2" />
              <a
                href="tel:305-696-0419"
                className="flex items-center gap-2 px-4 py-3 text-gold"
              >
                <Phone className="h-4 w-4" />
                305-696-0419
              </a>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mx-4 mt-2 rounded-md bg-gold px-5 py-3 text-center font-semibold text-charcoal"
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
