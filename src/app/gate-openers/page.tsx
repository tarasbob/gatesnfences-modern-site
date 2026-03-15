import type { Metadata } from "next";
import HeroBanner from "@/components/HeroBanner";
import BrandGrid from "@/components/BrandGrid";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Gate Openers & Operators",
  description:
    "Top-brand gate openers and operators: BFT, PowerMaster, Eagle, Elite, Ramset, Doorking, Viking, LiftMaster, and more. Slide, swing, and hydraulic openers in Miami, FL.",
  keywords: [
    "gate openers Miami",
    "gate operators",
    "sliding gate opener",
    "swing gate opener",
    "BFT gate opener",
    "LiftMaster gate opener",
    "automatic gate opener",
    "hydraulic gate opener",
  ],
  openGraph: {
    title: "Gate Openers & Operators | Gates N Fences Miami",
    description:
      "Top-brand gate openers and operators. Slide, swing, hydraulic, rack & pinion, and barrier openers from 15+ trusted brands.",
    url: "https://www.gatesnfences.com/gate-openers",
  },
};

const brands = [
  "BFT",
  "PowerMaster",
  "Eagle",
  "Elite",
  "Ramset",
  "Doorking",
  "Viking",
  "OSCO",
  "LiftMaster",
  "Allstar",
  "SEA",
  "FAAC",
  "Apollo",
  "Hysecurity",
  "Platinum",
];

const openerTypes = [
  {
    title: "Sliding Gate Openers",
    description:
      "Heavy-duty sliding gate operators for residential and commercial applications. Rack and pinion drive systems for smooth, reliable operation of your sliding gates.",
    iconName: "ArrowRightLeft" as const,
    features: [
      "Residential & commercial models",
      "Rack & pinion drive",
      "Heavy-duty construction",
      "Safety sensors included",
    ],
  },
  {
    title: "Swing Gate Openers",
    description:
      "Elegant swing gate operators that provide smooth, quiet operation. Available for single and dual swing gates with solar power options available.",
    iconName: "RotateCcw" as const,
    features: [
      "Single & dual gate models",
      "Quiet smooth operation",
      "Solar power options",
      "Battery backup available",
    ],
  },
  {
    title: "Hydraulic Gate Openers",
    description:
      "Premium hydraulic gate operators for heavy estate gates. Provide the smoothest and most powerful operation, ideal for oversized or extra-heavy gate installations.",
    iconName: "Droplets" as const,
    features: [
      "For heavy & oversized gates",
      "Smoothest operation",
      "Maximum power & reliability",
      "Estate gate specialists",
    ],
  },
  {
    title: "Rack & Pinion Operators",
    description:
      "Precision rack and pinion drive systems for sliding gates. Industrial-grade engineering ensures years of reliable, maintenance-free operation.",
    iconName: "Cog" as const,
    features: [
      "Industrial-grade engineering",
      "Low maintenance design",
      "High cycle reliability",
      "Commercial applications",
    ],
  },
  {
    title: "Barrier Gate Operators",
    description:
      "Commercial barrier gate operators for parking facilities, security checkpoints, and controlled access areas. Fast cycle times and durable construction.",
    iconName: "ShieldAlert" as const,
    features: [
      "Fast cycle times",
      "Parking & security use",
      "Durable commercial grade",
      "Access control integration",
    ],
  },
];

export default function GateOpenersPage() {
  return (
    <>
      <HeroBanner
        subtitle="Automation & Control"
        title="Gate Openers &amp; Operators"
        description="We carry and install gate openers from 15+ trusted brands. From residential swing gates to commercial sliding systems, we have the right solution."
      />

      {/* Opener types */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="text-center text-sm font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Opener Types
          </p>
          <h2
            className="text-center text-3xl font-bold text-charcoal md:text-4xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Choose the Right Operator
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {openerTypes.map((opener, index) => (
              <ProductCard
                key={opener.title}
                title={opener.title}
                description={opener.description}
                iconName={opener.iconName}
                features={opener.features}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <BrandGrid
        subtitle="Trusted Partners"
        title="Brands We Carry &amp; Install"
        brands={brands}
      />

      {/* Why choose us for openers */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <h2
            className="text-center text-3xl font-bold text-charcoal md:text-4xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Expert Installation &amp; Service
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />
          <p className="mx-auto mt-6 max-w-2xl text-center text-gray-500">
            Our aluminum gates extend gate opener life by 50% due to their lightweight construction. Combined with our expert installation and the industry&apos;s best brands, your gate automation will provide years of trouble-free operation.
          </p>
        </div>
      </section>

      <CTASection
        title="Automate Your Gate Today"
        description="Get expert advice on the right gate opener for your installation. Free consultation and competitive pricing."
      />
    </>
  );
}
