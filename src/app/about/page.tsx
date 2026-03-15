import type { Metadata } from "next";
import HeroBanner from "@/components/HeroBanner";
import CTASection from "@/components/CTASection";
import IconRenderer from "@/components/IconRenderer";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "35+ years of manufacturing custom ornamental gates and fences in Miami, FL. L.A. Ornamental & Rack Corp — quality craftsmanship and 110% dedication.",
  keywords: [
    "about Gates N Fences",
    "L.A. Ornamental",
    "Miami gate manufacturer",
    "custom gate company",
    "fence company Miami",
    "35 years experience",
  ],
  openGraph: {
    title: "About Gates N Fences | 35+ Years of Craftsmanship",
    description:
      "L.A. Ornamental & Rack Corp — 35+ years manufacturing custom ornamental gates and fences in Miami, FL.",
    url: "https://www.gatesnfences.com/about",
  },
};

const values = [
  {
    iconName: "Award" as const,
    title: "35+ Years of Excellence",
    description:
      "With over thirty-five years of experience in manufacturing and designing elegant, custom, or exotic aluminum driveway gates and fences, our customers can have peace of mind that they are receiving quality workmanship.",
  },
  {
    iconName: "Users" as const,
    title: "110% Dedication",
    description:
      "We are a fence company that gives our customers 110% of dedication to manufacture quality driveway gates and fences. Every project receives our full attention and commitment to excellence.",
  },
  {
    iconName: "Shield" as const,
    title: "Quality Craftsmanship",
    description:
      "Our quality aluminum gates offer elegance, security, safety, and complete satisfaction. Made from strong solid structural grade 1/2\" to 3/4\" cast aluminum ornamentation — not cheap hollow tubing.",
  },
  {
    iconName: "Heart" as const,
    title: "Customer Satisfaction",
    description:
      "Our past and future customers can have peace of mind that they are receiving quality workmanship. We offer a large selection of designs to choose from, or we can manufacture your custom design.",
  },
];

export default function AboutPage() {
  return (
    <>
      <HeroBanner
        subtitle="Our Story"
        title="35+ Years of Crafting Excellence"
        description="Since 1989, Gates N Fences has been Miami's trusted name in custom ornamental gates and fences."
        ctaText="Contact Us"
      />

      {/* Main about content */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 items-start">
            {/* Story */}
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-gold mb-3">
                About L.A. Ornamental
              </p>
              <h2
                className="text-3xl font-bold text-charcoal md:text-4xl"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                Miami&apos;s Premier Gate &amp; Fence Manufacturer
              </h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-gold" />

              <div className="mt-8 space-y-5 text-gray-600 leading-relaxed">
                <p>
                  L.A. Ornamental offers a wide selection of decorative custom
                  driveway gates in Aluminum or Wrought Metals. Our quality
                  aluminum gates offer elegance, security, safety, and complete
                  satisfaction.
                </p>
                <p>
                  We offer a large selection of designs to choose from, but we
                  can manufacture your custom made design. Choose from Security
                  Gates, Safety Gates — we specialize in Front Driveway Entrance
                  or Entry Gates.
                </p>
                <p>
                  Our Aluminum and Wrought Iron Driveway Gates are custom built
                  to jobsite specifications and can be ordered in grades ranging
                  from Residential to Commercial.
                </p>
                <p>
                  With over thirty-five years of experience in manufacturing and
                  designing elegant, custom, or exotic Aluminum Driveway Gates
                  and Fences, our past and future customers can have peace of
                  mind that they are receiving quality workmanship.
                </p>
                <p>
                  Manufacturing all custom estate gates, privacy gates, entrance
                  gates, in Aluminum or Wrought Iron for residential or
                  commercial applications is our specialty.
                </p>
              </div>
            </div>

            {/* Image placeholder */}
            <div className="space-y-6">
              <div className="h-72 rounded-xl bg-gradient-to-br from-charcoal to-charcoal-light flex items-center justify-center">
                <div className="text-center">
                  <p
                    className="text-5xl font-bold text-gold"
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                  >
                    35+
                  </p>
                  <p className="mt-2 text-sm text-white/60">
                    Years of Excellence
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Custom Designs", value: "Unlimited" },
                  { label: "Opener Brands", value: "15+" },
                  { label: "Grade Options", value: "Res & Com" },
                  { label: "Satisfaction", value: "110%" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg bg-cream p-5 text-center"
                  >
                    <p className="text-xl font-bold text-charcoal" style={{ fontFamily: "var(--font-playfair), serif" }}>
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="text-center text-sm font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Our Values
          </p>
          <h2
            className="text-center text-3xl font-bold text-charcoal md:text-4xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            What Sets Us Apart
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {values.map((value) => (
              <div
                key={value.title}
                className="flex gap-6 rounded-xl bg-white p-8 shadow-sm border border-gray-100"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-charcoal text-gold">
                  <IconRenderer name={value.iconName} className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-charcoal" style={{ fontFamily: "var(--font-playfair), serif" }}>
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product expertise */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-4 lg:px-8 text-center">
          <h2
            className="text-3xl font-bold text-charcoal md:text-4xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Our Specialties
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />

          <div className="mt-14 flex flex-wrap justify-center gap-3">
            {[
              "Custom Driveway Gates",
              "Estate Gates",
              "Privacy Gates",
              "Modern Gates",
              "Garden Gates",
              "Scissor Gates",
              "Aluminum Fencing",
              "Wrought Iron Fencing",
              "Pool Fences",
              "Balcony Railings",
              "Porch Railings",
              "Deck Railings",
              "Gate Openers",
              "Access Control",
              "Telephone Entry",
            ].map((specialty) => (
              <span
                key={specialty}
                className="rounded-full border border-gold/30 bg-cream px-5 py-2.5 text-sm font-medium text-charcoal"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Experience the Gates N Fences Difference"
        description="Join thousands of satisfied customers who trust us with their property's security and beauty."
      />
    </>
  );
}
