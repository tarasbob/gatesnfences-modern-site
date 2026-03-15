"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { iconMap, type IconName } from "@/lib/icons";

interface ProductCategory {
  title: string;
  description: string;
  href: string;
  iconName: IconName;
  features?: string[];
}

interface ProductShowcaseProps {
  title: string;
  subtitle?: string;
  products: ProductCategory[];
}

export default function ProductShowcase({
  title,
  subtitle,
  products,
}: ProductShowcaseProps) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {subtitle && (
          <p className="text-center text-sm font-medium uppercase tracking-[0.3em] text-gold mb-3">
            {subtitle}
          </p>
        )}
        <h2
          className="text-center text-3xl font-bold text-charcoal md:text-4xl lg:text-5xl"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          {title}
        </h2>
        <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => {
            const Icon = iconMap[product.iconName];
            return (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  href={product.href}
                  className="group relative flex h-full flex-col rounded-xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5 hover:-translate-y-1"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-charcoal text-gold transition-colors group-hover:bg-gold group-hover:text-charcoal">
                    {Icon && <Icon className="h-7 w-7" />}
                  </div>
                  <h3
                    className="text-xl font-bold text-charcoal group-hover:text-gold-dark transition-colors"
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                  >
                    {product.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500 flex-1">
                    {product.description}
                  </p>
                  {product.features && (
                    <ul className="mt-4 space-y-1.5">
                      {product.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-2 text-xs text-gray-400"
                        >
                          <span className="h-1 w-1 rounded-full bg-gold" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                  <span className="mt-5 inline-flex items-center text-sm font-semibold text-gold opacity-0 transition-opacity group-hover:opacity-100">
                    Learn More &rarr;
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
