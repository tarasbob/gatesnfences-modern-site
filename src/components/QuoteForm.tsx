"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

const productOptions = [
  "Driveway Gates",
  "Garden Gates",
  "Fencing",
  "Railings",
  "Gate Openers",
  "Access Control",
  "Gate Accessories",
  "Other",
];

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-xl bg-white p-12 text-center shadow-lg"
      >
        <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
        <h3
          className="text-2xl font-bold text-charcoal"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          Thank You!
        </h3>
        <p className="mt-2 text-gray-500">
          We&apos;ve received your request. Our team will contact you within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl bg-white p-8 shadow-lg lg:p-10"
    >
      <h3
        className="text-2xl font-bold text-charcoal mb-1"
        style={{ fontFamily: "var(--font-playfair), serif" }}
      >
        Request a Free Quote
      </h3>
      <p className="text-sm text-gray-500 mb-8">
        Tell us about your project and we&apos;ll provide a custom estimate.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-1.5">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            placeholder="john@example.com"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-1.5">
            Phone *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            placeholder="(305) 555-0123"
          />
        </div>

        <div>
          <label htmlFor="product" className="block text-sm font-medium text-charcoal mb-1.5">
            Product Interest *
          </label>
          <select
            id="product"
            name="product"
            required
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold bg-white"
          >
            <option value="">Select a product</option>
            {productOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-1.5">
          Project Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold resize-none"
          placeholder="Describe your project, dimensions, style preferences..."
        />
      </div>

      <button
        type="submit"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3.5 text-sm font-semibold text-charcoal transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20"
      >
        <Send className="h-4 w-4" />
        Submit Quote Request
      </button>
    </form>
  );
}
