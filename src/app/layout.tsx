import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Gates N Fences | Custom Ornamental Gates & Fences in Miami, FL",
    template: "%s | Gates N Fences",
  },
  description:
    "Miami's premier custom ornamental gate and fence manufacturer. 35+ years crafting luxury aluminum driveway gates, fencing, railings, and access control systems.",
  keywords: [
    "custom gates Miami",
    "ornamental gates",
    "aluminum driveway gates",
    "wrought iron fences",
    "gate openers",
    "access control",
    "Miami fence company",
    "custom fencing",
    "estate gates",
    "privacy gates",
  ],
  openGraph: {
    title: "Gates N Fences | Custom Ornamental Gates & Fences in Miami, FL",
    description:
      "Miami's premier custom ornamental gate and fence manufacturer. 35+ years crafting luxury aluminum driveway gates, fencing, railings, and access control systems.",
    url: "https://www.gatesnfences.com",
    siteName: "Gates N Fences",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.gatesnfences.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Gates N Fences (L.A. Ornamental & Rack Corp)",
  description:
    "Custom ornamental gate and fence manufacturer in Miami, FL with over 35 years of experience.",
  url: "https://www.gatesnfences.com",
  telephone: "305-696-0419",
  faxNumber: "305-696-0461",
  email: "LAOrnamental@Aol.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3708 N.W. 82nd Street",
    addressLocality: "Miami",
    addressRegion: "FL",
    postalCode: "33147",
    addressCountry: "US",
  },
  areaServed: {
    "@type": "City",
    name: "Miami",
  },
  priceRange: "$$$",
  openingHours: "Mo-Fr 08:00-17:00",
  sameAs: [],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Custom Gates & Fences",
    itemListElement: [
      {
        "@type": "OfferCatalog",
        name: "Driveway Gates",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Custom Decorative Ornamental Driveway Gates" } },
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Modern Driveway Gates" } },
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Privacy Driveway Gates" } },
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Estate Metal Driveway Gates" } },
        ],
      },
      {
        "@type": "OfferCatalog",
        name: "Fencing",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Aluminum Picket Fence" } },
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Custom Wrought Iron Fence" } },
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Pool Fences" } },
        ],
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
        style={{ fontFamily: "var(--font-inter), sans-serif" }}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
