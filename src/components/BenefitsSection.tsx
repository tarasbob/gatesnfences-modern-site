"use client";

import { motion } from "framer-motion";
import { DollarSign, Feather, Shield, Paintbrush, Wrench } from "lucide-react";

const benefits = [
  {
    icon: DollarSign,
    title: "Cost Effective",
    description:
      "Aluminum gates are less costly than steel gates. Get the same elaborate design within your budget.",
  },
  {
    icon: Feather,
    title: "Lightweight",
    description:
      "Very light compared to steel, easier to open. Minimal wear on rollers and hinges. Extends gate opener life by 50%.",
  },
  {
    icon: Shield,
    title: "Superior Durability",
    description:
      "Not damaged by rust or corrosion. Made from solid plate aluminum 1/2 to 1 inch thick.",
  },
  {
    icon: Paintbrush,
    title: "Stunning Appearance",
    description:
      "Materials TWICE as thick as typical metal gates. Widest selection of powder coat oven-baked colors, styles, and custom sizes.",
  },
  {
    icon: Wrench,
    title: "Zero Maintenance",
    description:
      "No sanding, priming, or repainting needed. Endures the elements without flaking, chipping, or cracking.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <p className="text-center text-sm font-medium uppercase tracking-[0.3em] text-gold mb-3">
          The Aluminum Advantage
        </p>
        <h2
          className="text-center text-3xl font-bold text-charcoal md:text-4xl lg:text-5xl"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          Why Choose Aluminum?
        </h2>
        <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />
        <p className="mx-auto mt-6 max-w-2xl text-center text-gray-500">
          Our premium aluminum gates provide the authentic look of cast iron
          without the bulky weight and constant maintenance.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-charcoal text-gold shadow-lg shadow-charcoal/20">
                  <Icon className="h-7 w-7" />
                </div>
                <h3
                  className="mt-5 text-lg font-bold text-charcoal"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
