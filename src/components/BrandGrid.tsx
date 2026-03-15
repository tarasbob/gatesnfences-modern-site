"use client";

import { motion } from "framer-motion";

interface BrandGridProps {
  title: string;
  subtitle?: string;
  brands: string[];
}

export default function BrandGrid({ title, subtitle, brands }: BrandGridProps) {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {subtitle && (
          <p className="text-center text-sm font-medium uppercase tracking-[0.3em] text-gold mb-3">
            {subtitle}
          </p>
        )}
        <h2
          className="text-center text-3xl font-bold text-charcoal md:text-4xl"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          {title}
        </h2>
        <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {brands.map((brand, index) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="flex h-24 items-center justify-center rounded-xl border border-gray-200 bg-white p-4 text-center shadow-sm transition-all hover:border-gold/40 hover:shadow-md"
            >
              <span className="text-sm font-semibold text-charcoal">
                {brand}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
