import type { Metadata } from "next";
import HeroBanner from "@/components/HeroBanner";
import QuoteForm from "@/components/QuoteForm";
import { Phone, Mail, MapPin, Printer, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us & Get a Quote",
  description:
    "Contact Gates N Fences for a free quote on custom gates, fences, railings, and access control systems. Call 305-696-0419 or visit us in Miami, FL.",
  keywords: [
    "contact Gates N Fences",
    "free quote gates",
    "Miami gate company contact",
    "custom gate estimate",
    "fence quote Miami",
  ],
  openGraph: {
    title: "Contact Us & Get a Quote | Gates N Fences Miami",
    description:
      "Contact Gates N Fences for a free quote on custom gates, fences, railings, and access control systems.",
    url: "https://www.gatesnfences.com/contact",
  },
};

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "305-696-0419",
    href: "tel:305-696-0419",
  },
  {
    icon: Printer,
    label: "Fax",
    value: "305-696-0461",
  },
  {
    icon: Mail,
    label: "Email",
    value: "LAOrnamental@Aol.com",
    href: "mailto:LAOrnamental@Aol.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "3708 N.W. 82nd Street, Miami, FL 33147",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Monday – Friday: 8:00 AM – 5:00 PM",
  },
];

export default function ContactPage() {
  return (
    <>
      <HeroBanner
        subtitle="Get In Touch"
        title="Request a Free Quote"
        description="Tell us about your project and receive a custom estimate. Over 35 years of craftsmanship — your satisfaction is our priority."
        ctaText=""
        ctaHref=""
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Quote form */}
            <div>
              <QuoteForm />
            </div>

            {/* Contact info */}
            <div>
              <h2
                className="text-2xl font-bold text-charcoal mb-1"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                Contact Information
              </h2>
              <p className="text-sm text-gray-500 mb-8">
                Reach us by phone, email, or visit our facility in Miami.
              </p>

              <div className="space-y-6">
                {contactInfo.map((info) => {
                  const Icon = info.icon;
                  const content = (
                    <div className="flex items-start gap-4 rounded-lg border border-gray-100 p-5 transition-colors hover:border-gold/30">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-charcoal text-gold">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                          {info.label}
                        </p>
                        <p className="mt-1 text-sm text-charcoal">
                          {info.value}
                        </p>
                      </div>
                    </div>
                  );

                  return info.href ? (
                    <a key={info.label} href={info.href} className="block">
                      {content}
                    </a>
                  ) : (
                    <div key={info.label}>{content}</div>
                  );
                })}
              </div>

              {/* Company info card */}
              <div className="mt-8 rounded-xl bg-charcoal p-8">
                <h3
                  className="text-lg font-bold text-white"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  L.A. Ornamental &amp; Rack Corp
                </h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-gold">
                  DBA: Gates N Fences
                </p>
                <p className="mt-4 text-sm text-white/60 leading-relaxed">
                  With over 35 years of experience manufacturing and designing
                  elegant custom aluminum driveway gates and fences, we provide
                  quality workmanship for residential and commercial
                  applications throughout Miami and South Florida.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
