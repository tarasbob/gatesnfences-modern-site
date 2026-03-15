"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  description,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={centered ? "text-center" : ""}
    >
      {subtitle && (
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-gold mb-3">
          {subtitle}
        </p>
      )}
      <h2
        className={`text-3xl font-bold md:text-4xl ${light ? "text-white" : "text-charcoal"}`}
        style={{ fontFamily: "var(--font-playfair), serif" }}
      >
        {title}
      </h2>
      <div className={`mt-4 h-1 w-16 rounded-full bg-gold ${centered ? "mx-auto" : ""}`} />
      {description && (
        <p className={`mt-4 max-w-2xl text-base leading-relaxed ${centered ? "mx-auto" : ""} ${light ? "text-white/70" : "text-gray-500"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
