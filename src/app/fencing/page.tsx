import type { Metadata } from "next";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Custom Fencing",
  description:
    "Premium aluminum picket fences, custom wrought iron fencing, and safety-compliant pool fences. Custom manufactured in Miami, FL.",
  keywords: [
    "aluminum fence Miami",
    "wrought iron fence",
    "pool fence Miami",
    "custom fencing",
    "picket fence aluminum",
    "safety fence",
  ],
  openGraph: {
    title: "Custom Fencing | Gates N Fences Miami",
    description:
      "Premium aluminum picket fences, custom wrought iron fencing, and safety-compliant pool fences.",
    url: "https://www.gatesnfences.com/fencing",
  },
};

const fenceTypes = [
  {
    title: "Aluminum Picket Fence",
    description:
      "Classic picket fence design crafted in premium aluminum that will never rust. Available in a wide selection of powder coat oven-baked colors to complement any property. Residential and commercial grades available.",
    iconName: "Fence" as const,
    features: [
      "Rust-proof aluminum construction",
      "Multiple powder coat colors",
      "Residential & commercial grades",
      "Low maintenance — no repainting",
      "Custom heights and spacing",
    ],
  },
  {
    title: "Custom Wrought Iron Fence",
    description:
      "Traditional wrought iron fencing with ornamental details crafted by our skilled artisans. Each section is custom designed and manufactured to your specifications with elegant scrollwork and finials.",
    iconName: "Hammer" as const,
    features: [
      "Hand-crafted ornamental details",
      "Custom designs to specification",
      "Decorative scrollwork & finials",
      "Powder coat finish protection",
      "Matching gate designs available",
    ],
  },
  {
    title: "Pool Fences",
    description:
      "Safety-compliant aluminum pool fences designed to protect children and pets while maintaining an elegant appearance. Meets all local pool safety code requirements without sacrificing style.",
    iconName: "Waves" as const,
    features: [
      "Safety code compliant",
      "Self-closing gate hardware",
      "Aluminum — will never rust",
      "Unobstructed pool views",
      "Child & pet safe design",
    ],
  },
];

export default function FencingPage() {
  return (
    <>
      <HeroBanner
        subtitle="Custom Fencing Solutions"
        title="Premium Fences That Define Your Property"
        description="From elegant aluminum picket fences to ornamental wrought iron and safety-compliant pool fencing — all custom manufactured to your specifications."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="text-center text-sm font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Fencing Collection
          </p>
          <h2
            className="text-center text-3xl font-bold text-charcoal md:text-4xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Fences Built to Last
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {fenceTypes.map((fence, index) => (
              <ProductCard
                key={fence.title}
                title={fence.title}
                description={fence.description}
                iconName={fence.iconName}
                features={fence.features}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why our fences */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-4 lg:px-8 text-center">
          <h2
            className="text-3xl font-bold text-charcoal md:text-4xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            The Gates N Fences Difference
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                title: "Custom Manufactured",
                desc: "Every fence is built to your exact dimensions and design preferences. No off-the-shelf compromises.",
              },
              {
                title: "Premium Materials",
                desc: "Solid structural grade aluminum and quality wrought iron — materials twice as thick as typical fences.",
              },
              {
                title: "Expert Installation",
                desc: "Over 35 years of experience ensuring every installation is precise, secure, and built to last.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl bg-white p-8 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-charcoal" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Secure & Beautify Your Property"
        description="Get a custom fencing solution designed specifically for your property. Free consultation and quotes."
      />
    </>
  );
}
