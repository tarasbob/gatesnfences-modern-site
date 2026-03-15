import type { Metadata } from "next";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Custom Driveway Gates",
  description:
    "Premium custom ornamental driveway gates in aluminum and wrought iron. Modern, estate, privacy, and garden gate designs built to your specifications in Miami, FL.",
  keywords: [
    "driveway gates Miami",
    "custom gates",
    "aluminum driveway gates",
    "estate gates",
    "privacy gates",
    "modern gates",
    "ornamental gates",
  ],
  openGraph: {
    title: "Custom Driveway Gates | Gates N Fences Miami",
    description:
      "Premium custom ornamental driveway gates in aluminum and wrought iron. Modern, estate, privacy, and garden gate designs.",
    url: "https://www.gatesnfences.com/driveway-gates",
  },
};

const gateTypes = [
  {
    title: "Custom Decorative Ornamental Gates",
    description:
      "Our signature custom ornamental driveway gates in aluminum or wrought iron. Each gate is individually designed and manufactured to your exact specifications with elegant scrollwork and decorative elements.",
    iconName: "DoorOpen" as const,
    features: [
      "Custom designs to your specifications",
      "Aluminum or wrought iron",
      "Powder coat oven-baked finish",
      "Residential & commercial grades",
    ],
  },
  {
    title: "Modern Driveway Gates",
    description:
      "Clean-lined contemporary driveway gates featuring all-welded construction and premium powder coat oven-baked finishes. Perfect for modern homes seeking sleek, minimalist design with maximum security.",
    iconName: "Minimize2" as const,
    features: [
      "All-welded construction",
      "Contemporary minimalist design",
      "Powder coat oven-baked finish",
      "Custom sizing available",
    ],
  },
  {
    title: "Custom Driveway Gates",
    description:
      "Fully custom driveway gates built to your precise specifications. All necessary hardware is included. From concept to installation, we bring your vision to life with premium materials and expert craftsmanship.",
    iconName: "Wrench" as const,
    features: [
      "Built to custom specs",
      "All hardware included",
      "Any design, any size",
      "Professional installation",
    ],
  },
  {
    title: "Privacy Driveway Gates",
    description:
      "Elegant privacy gates with metal backing, wood inserts, or plexiglas privacy panels. Perfect for homeowners who want security and seclusion without sacrificing style.",
    iconName: "Eye" as const,
    features: [
      "Metal backing options",
      "Wood insert designs",
      "Plexiglas privacy panels",
      "Full or partial privacy",
    ],
  },
  {
    title: "Estate Metal Driveway Gates",
    description:
      "Grand estate-style gates designed for luxury properties. These impressive entrance gates make a statement with elaborate ornamental details and premium cast aluminum construction.",
    iconName: "Castle" as const,
    features: [
      "Grand estate designs",
      "Premium cast aluminum",
      "Elaborate ornamentation",
      "Designed for luxury properties",
    ],
  },
  {
    title: "Garden & Walk-Through Gates",
    description:
      "Decorative garden and walk-through gates to complement your landscape. Available in matching styles with your driveway gates for a cohesive property aesthetic.",
    iconName: "TreePine" as const,
    features: [
      "Matching driveway gate styles",
      "Compact walk-through sizes",
      "Decorative scrollwork",
      "Self-closing springs available",
    ],
  },
  {
    title: "Modern Garden Gates",
    description:
      "Contemporary garden gates with clean lines and modern aesthetics. Built with the same premium aluminum construction and powder coat finishes as our driveway gates.",
    iconName: "Sparkles" as const,
    features: [
      "Modern minimalist design",
      "Premium aluminum",
      "Multiple finish options",
      "Low maintenance",
    ],
  },
  {
    title: "Privacy Garden Gates",
    description:
      "Garden gates with privacy features including solid panels, wood inserts, and plexiglas backing. Keep your garden spaces private while maintaining elegant design.",
    iconName: "ShieldCheck" as const,
    features: [
      "Full privacy panels",
      "Wood insert options",
      "Plexiglas backing",
      "Secure locking hardware",
    ],
  },
  {
    title: "Scissor Gates",
    description:
      "Heavy-duty accordion and retractable scissor gates for industrial and commercial applications. Durable, secure, and built to withstand high-traffic environments.",
    iconName: "Scissors" as const,
    features: [
      "Heavy-duty construction",
      "Accordion/retractable design",
      "Industrial applications",
      "High-traffic durability",
    ],
  },
];

export default function DrivewayGatesPage() {
  return (
    <>
      <HeroBanner
        subtitle="Custom Crafted in Miami"
        title="Premium Driveway Gates"
        description="From modern minimalist to ornate estate designs — every gate is custom manufactured to your exact specifications in aluminum or wrought iron."
      />

      {/* Key features strip */}
      <section className="bg-cream py-10">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5 text-center">
            {[
              "Aluminum Will NEVER Rust",
              "Authentic Cast Iron Look",
              'Solid 1/2" to 3/4" Aluminum',
              "Lightweight Construction",
              "SS Ball Bearing Hinges",
            ].map((feature) => (
              <div
                key={feature}
                className="rounded-lg border border-gold/20 bg-white p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="text-center text-sm font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Our Gate Collection
          </p>
          <h2
            className="text-center text-3xl font-bold text-charcoal md:text-4xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Every Style, Every Size, Custom Built
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {gateTypes.map((gate, index) => (
              <ProductCard
                key={gate.title}
                title={gate.title}
                description={gate.description}
                iconName={gate.iconName}
                features={gate.features}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Materials section */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <p className="text-center text-sm font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Premium Materials
          </p>
          <h2
            className="text-center text-3xl font-bold text-charcoal md:text-4xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Built to Last a Lifetime
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Aluminum",
                desc: "Solid plate aluminum 1/2 to 1 inch thick. Will never rust. Materials twice as thick as typical metal gates.",
              },
              {
                name: "Wrought Iron",
                desc: "Traditional wrought iron construction for classic elegance. Custom-forged details and timeless beauty.",
              },
              {
                name: "Steel",
                desc: "Structural grade steel for maximum strength. Ideal for commercial and industrial applications.",
              },
              {
                name: "Powder Coat Finishes",
                desc: "Oven-baked powder coat finishes in a wide selection of colors. No flaking, chipping, or cracking.",
              },
              {
                name: "Plexiglas Backing",
                desc: "Clear or tinted plexiglas panels for privacy gates. Blocks view while allowing light transmission.",
              },
              {
                name: "Wood Inserts",
                desc: "Premium wood inserts for a warm, natural privacy option. Pairs beautifully with aluminum or iron frames.",
              },
            ].map((mat) => (
              <div key={mat.name} className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-charcoal" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  {mat.name}
                </h3>
                <p className="mt-2 text-sm text-gray-500">{mat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Design Your Perfect Gate"
        description="Every gate we build is a one-of-a-kind creation. Tell us your vision and we'll bring it to life."
      />
    </>
  );
}
