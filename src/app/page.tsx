import HeroBanner from "@/components/HeroBanner";
import ProductShowcase from "@/components/ProductShowcase";
import BenefitsSection from "@/components/BenefitsSection";
import CTASection from "@/components/CTASection";
import IconRenderer from "@/components/IconRenderer";

const products = [
  {
    title: "Driveway Gates",
    description:
      "Custom decorative ornamental driveway gates in aluminum or wrought iron. Modern, estate, and privacy designs.",
    href: "/driveway-gates",
    iconName: "DoorOpen" as const,
    features: ["Modern & Estate", "Privacy Panels", "Custom Designs"],
  },
  {
    title: "Fencing",
    description:
      "Premium aluminum picket fences, custom wrought iron fencing, and safety-compliant pool fences.",
    href: "/fencing",
    iconName: "Fence" as const,
    features: ["Aluminum Picket", "Wrought Iron", "Pool Fences"],
  },
  {
    title: "Railings",
    description:
      "Elegant balcony, porch, and deck railings in aluminum, wrought iron, or steel with powder-coat finishes.",
    href: "/railings",
    iconName: "GalleryVertical" as const,
    features: ["Balcony & Porch", "Deck Railings", "Custom Made"],
  },
  {
    title: "Gate Openers",
    description:
      "Top-brand gate openers and operators including BFT, LiftMaster, Elite, and 12 more trusted brands.",
    href: "/gate-openers",
    iconName: "Cog" as const,
    features: ["Slide & Swing", "Hydraulic", "15+ Brands"],
  },
];

const features = [
  {
    title: "Access Control",
    description:
      "Phone entry systems, remote controls, card readers, and security equipment from leading manufacturers.",
    href: "/access-control",
    iconName: "Lock" as const,
    features: ["Phone Entry", "Card Readers", "Remotes"],
  },
  {
    title: "Security Features",
    description:
      "Strong solid structural grade 1/2\" to 3/4\" cast aluminum — not cheap hollow tubing. Built for safety and security.",
    href: "/about",
    iconName: "Shield" as const,
    features: ["Never Rusts", "Cast Aluminum", "Ball Bearing Hinges"],
  },
];

export default function HomePage() {
  return (
    <>
      <HeroBanner
        subtitle="Miami's Premier Gate & Fence Manufacturer"
        title="Crafting Elegant Custom Gates & Fences Since 1989"
        description="Designed to enhance the entry of your home with custom ornamental decorative driveway gates while bringing safety, security, and convenience."
        ctaText="Request a Free Quote"
        ctaHref="/contact"
        secondaryCta={{ text: "View Our Products", href: "/driveway-gates" }}
      />

      <ProductShowcase
        subtitle="Our Expertise"
        title="Premium Products & Services"
        products={products}
      />

      <BenefitsSection />

      {/* Features row */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="text-center text-sm font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Complete Solutions
          </p>
          <h2
            className="text-center text-3xl font-bold text-charcoal md:text-4xl lg:text-5xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Security &amp; Automation
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            {features.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="group flex gap-6 rounded-xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:border-gold/30 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-charcoal text-gold transition-colors group-hover:bg-gold group-hover:text-charcoal">
                  <IconRenderer name={item.iconName} className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-charcoal" style={{ fontFamily: "var(--font-playfair), serif" }}>
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{item.description}</p>
                  {item.features && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.features.map((f) => (
                        <span key={f} className="rounded-full bg-cream px-3 py-1 text-xs text-charcoal">
                          {f}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-charcoal py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
            {[
              { value: "35+", label: "Years Experience" },
              { value: "1000+", label: "Gates Installed" },
              { value: "15+", label: "Opener Brands" },
              { value: "100%", label: "Custom Built" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-gold md:text-4xl" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
