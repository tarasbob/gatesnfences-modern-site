"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface CTASectionProps {
  title?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function CTASection({
  title = "Ready to Transform Your Property?",
  description = "Contact us today for a free consultation and custom quote. Over 35 years of craftsmanship excellence.",
  ctaText = "Get Your Free Quote",
  ctaHref = "/contact",
}: CTASectionProps) {
  return (
    <section className="relative bg-charcoal py-20 lg:py-28 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-white md:text-4xl lg:text-5xl"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          {title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-5 max-w-xl text-lg text-white/60"
        >
          {description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href={ctaHref}
            className="rounded-md bg-gold px-10 py-4 text-sm font-semibold text-charcoal transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20"
          >
            {ctaText}
          </Link>
          <a
            href="tel:305-696-0419"
            className="rounded-md border border-gold/40 px-10 py-4 text-sm font-semibold text-gold transition-all hover:bg-gold/10 hover:border-gold"
          >
            Call 305-696-0419
          </a>
        </motion.div>
      </div>
    </section>
  );
}
