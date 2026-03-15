import type { Metadata } from "next";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Access Control Systems",
  description:
    "Complete access control systems: telephone entry, remote controls, card readers, keypads, wireless entry, loop detectors, and magnetic locks. Miami, FL.",
  keywords: [
    "access control Miami",
    "telephone entry system",
    "gate remote control",
    "card reader",
    "keypad entry",
    "gate access control",
    "wireless gate entry",
    "Doorking",
    "LiftMaster",
  ],
  openGraph: {
    title: "Access Control Systems | Gates N Fences Miami",
    description:
      "Complete access control solutions: telephone entry, remotes, card readers, keypads, and more.",
    url: "https://www.gatesnfences.com/access-control",
  },
};

const accessProducts = [
  {
    title: "Telephone Entry Systems",
    description:
      "Advanced telephone entry systems from leading manufacturers including Linear, Select Engineering, American Access, Sentex, Doorking, LiftMaster, and Elite.",
    iconName: "Phone" as const,
    features: [
      "Linear & Select Engineering",
      "American Access & Sentex",
      "Doorking & LiftMaster",
      "Elite systems",
    ],
  },
  {
    title: "Remote Controls",
    description:
      "Reliable wireless remote controls from Multi-Code, Linear, LiftMaster, Heddolf, and Skylink. Convenient one-touch gate access for all family members.",
    iconName: "Radio" as const,
    features: [
      "Multi-Code & Linear",
      "LiftMaster & Heddolf",
      "Skylink systems",
      "Multi-channel options",
    ],
  },
  {
    title: "Card Readers & Proximity Cards",
    description:
      "Secure card reader and proximity card systems for controlled access. Perfect for multi-tenant residential buildings and commercial properties.",
    iconName: "CreditCard" as const,
    features: [
      "Proximity card technology",
      "Multi-tenant support",
      "High security encryption",
      "Easy user management",
    ],
  },
  {
    title: "Key Pads",
    description:
      "Durable keypads for code-based gate entry. Programmable with multiple user codes, temporary access codes, and management features for secure entry.",
    iconName: "Lock" as const,
    features: [
      "Multiple user codes",
      "Temporary access codes",
      "Backlit displays",
      "Weather resistant",
    ],
  },
  {
    title: "Wireless Telephone Entry",
    description:
      "Cutting-edge wireless telephone entry systems that connect to your cellular phone. Grant access from anywhere — no landline required.",
    iconName: "Wifi" as const,
    features: [
      "No landline required",
      "Cellular connectivity",
      "Remote access control",
      "Smartphone compatible",
    ],
  },
  {
    title: "Loop Detectors & Safety Photo Sensors",
    description:
      "In-ground loop detectors and safety photo sensors for automatic vehicle detection and obstruction prevention. Essential safety equipment for all automated gates.",
    iconName: "Eye" as const,
    features: [
      "Vehicle detection",
      "Safety photo sensors",
      "Obstruction prevention",
      "Code-compliant safety",
    ],
  },
  {
    title: "IP Voice over Internet",
    description:
      "Modern IP-based voice over internet entry systems for advanced access control. Integrates with your network for remote management and monitoring capabilities.",
    iconName: "Globe" as const,
    features: [
      "Network integration",
      "Remote management",
      "Voice communication",
      "Modern IP technology",
    ],
  },
  {
    title: "Magnetic Locks & Electric Strikes",
    description:
      "High-security magnetic locks and electric strikes for pedestrian gates and doors. Reliable electromagnetic holding force with fail-safe and fail-secure options.",
    iconName: "Lock" as const,
    features: [
      "Electromagnetic holding",
      "Fail-safe options",
      "Fail-secure options",
      "Pedestrian gates & doors",
    ],
  },
  {
    title: "Circuit Boards & Motherboards",
    description:
      "Replacement main circuit boards and motherboards for all major gate opener brands. Expert diagnostics and installation to get your system running again.",
    iconName: "Cpu" as const,
    features: [
      "All major brands",
      "Expert diagnostics",
      "Professional installation",
      "Fast turnaround",
    ],
  },
];

export default function AccessControlPage() {
  return (
    <>
      <HeroBanner
        subtitle="Security & Convenience"
        title="Access Control Systems"
        description="Complete access control solutions from telephone entry systems and remote controls to card readers, keypads, and advanced wireless entry."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="text-center text-sm font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Access Control Solutions
          </p>
          <h2
            className="text-center text-3xl font-bold text-charcoal md:text-4xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Control Who Enters Your Property
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {accessProducts.map((product, index) => (
              <ProductCard
                key={product.title}
                title={product.title}
                description={product.description}
                iconName={product.iconName}
                features={product.features}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Secure Your Property Today"
        description="From simple remote controls to advanced telephone entry systems — we design and install complete access control solutions."
      />
    </>
  );
}
