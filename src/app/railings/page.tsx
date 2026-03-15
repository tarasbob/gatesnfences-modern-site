import type { Metadata } from "next";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Custom Railings",
  description:
    "Elegant custom railings for balconies, porches, decks, and staircases. Aluminum, wrought iron, and steel with powder coat finishes. Made in Miami, FL.",
  keywords: [
    "railings Miami",
    "balcony railings",
    "porch railings",
    "deck railings",
    "custom railings",
    "aluminum railings",
    "wrought iron railings",
    "modern railings",
  ],
  openGraph: {
    title: "Custom Railings | Gates N Fences Miami",
    description:
      "Elegant custom railings for balconies, porches, decks, and staircases in aluminum, wrought iron, and steel.",
    url: "https://www.gatesnfences.com/railings",
  },
};

const railingTypes = [
  {
    title: "Balcony Railings",
    description:
      "Elegant balcony railings that combine safety with stunning design. Custom manufactured in aluminum or wrought iron to complement your building's architecture.",
    iconName: "Building2" as const,
    features: [
      "Custom designs for any building style",
      "Aluminum or wrought iron",
      "Code-compliant safety standards",
      "Weather-resistant finishes",
    ],
  },
  {
    title: "Front Porch Railings",
    description:
      "Welcome guests with beautifully crafted porch railings. Ornamental details add curb appeal while providing secure handrails for your home's entrance.",
    iconName: "Home" as const,
    features: [
      "Enhances curb appeal",
      "Ornamental design options",
      "Secure handrail construction",
      "Matching gate styles available",
    ],
  },
  {
    title: "Deck Railings",
    description:
      "Durable deck railings in metal, aluminum, or wrought iron steel. Built to withstand outdoor conditions while providing a beautiful finishing touch to your deck.",
    iconName: "Layers" as const,
    features: [
      "Metal, aluminum, or wrought iron steel",
      "Outdoor weather resistance",
      "Multiple style options",
      "Custom sizing to fit any deck",
    ],
  },
  {
    title: "Modern Balcony Railings",
    description:
      "Contemporary railing designs with clean lines and minimalist aesthetics. Perfect for modern architecture and new construction projects.",
    iconName: "Minimize2" as const,
    features: [
      "Clean, contemporary lines",
      "Minimalist modern design",
      "Premium aluminum construction",
      "Sleek powder coat finishes",
    ],
  },
  {
    title: "Custom Decorative Railings & Handrails",
    description:
      "Fully custom decorative railings and handrails designed to your vision. From intricate scrollwork to bold geometric patterns, our artisans bring your ideas to life.",
    iconName: "Sparkles" as const,
    features: [
      "One-of-a-kind designs",
      "Intricate scrollwork available",
      "Geometric or traditional patterns",
      "Artisan craftsmanship",
    ],
  },
  {
    title: "Powder-Coated Railings",
    description:
      "All our railings are available with premium powder coat oven-baked finishes. Choose from a wide color selection for a finish that lasts without sanding or repainting.",
    iconName: "GalleryVertical" as const,
    features: [
      "Wide color selection",
      "Oven-baked powder coat",
      "No sanding or repainting",
      "Resists flaking & chipping",
    ],
  },
];

export default function RailingsPage() {
  return (
    <>
      <HeroBanner
        subtitle="Custom Crafted Railings"
        title="Railings That Elevate Every Space"
        description="From ornate balcony railings to sleek modern handrails — custom manufactured in aluminum, wrought iron, or steel with powder coat finishes."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="text-center text-sm font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Railing Collection
          </p>
          <h2
            className="text-center text-3xl font-bold text-charcoal md:text-4xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Precision Craftsmanship for Every Application
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {railingTypes.map((railing, index) => (
              <ProductCard
                key={railing.title}
                title={railing.title}
                description={railing.description}
                iconName={railing.iconName}
                features={railing.features}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Enhance Your Space with Custom Railings"
        description="From residential balconies to commercial properties, we craft railings that combine beauty with safety."
      />
    </>
  );
}
