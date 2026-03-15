"use client";

import { motion } from "framer-motion";
import { iconMap, type IconName } from "@/lib/icons";

interface ProductCardProps {
  title: string;
  description: string;
  iconName: IconName;
  features?: string[];
  index?: number;
}

export default function ProductCard({
  title,
  description,
  iconName,
  features,
  index = 0,
}: ProductCardProps) {
  const Icon = iconMap[iconName];
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col rounded-xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5"
    >
      {/* Image placeholder */}
      <div className="mb-6 h-48 w-full overflow-hidden rounded-lg bg-gradient-to-br from-charcoal to-charcoal-light flex items-center justify-center">
        {Icon && (
          <Icon className="h-16 w-16 text-gold/50 transition-transform duration-500 group-hover:scale-110" />
        )}
      </div>

      <h3
        className="text-xl font-bold text-charcoal"
        style={{ fontFamily: "var(--font-playfair), serif" }}
      >
        {title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-500">
        {description}
      </p>

      {features && features.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-gray-100 pt-5">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2.5 text-sm text-gray-600"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold/10 text-gold text-xs">
                ✓
              </span>
              {feature}
            </li>
          ))}
        </ul>
      )}
    </motion.article>
  );
}
