import type { Metadata } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Jost } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { IS_LIVE_SITE, SITE_URL } from "@/lib/deployment";
import { SITE } from "@/lib/site";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-bodoni",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: IS_LIVE_SITE
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
  title: {
    default: "Wren & Wolf — Craft Cocktail Bar & Chef Driven Kitchen | Downtown Phoenix",
    template: "%s · Wren & Wolf",
  },
  description:
    "Two houses, one address in Downtown Phoenix. Wren by day — coffee bar, breakfast and lunch. Wolf by night — inventive steakhouse fare, craft cocktails and the Trophy Room.",
  openGraph: {
    title: "Wren & Wolf — Downtown Phoenix",
    description: "Coffee by sunrise. Cocktails by moonlight. 2 N Central Ave, Phoenix.",
    type: "website",
    locale: "en_US",
    siteName: "Wren & Wolf",
  },
  twitter: { card: "summary_large_image", title: "Wren & Wolf — Downtown Phoenix" },
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE.name,
  servesCuisine: ["American", "Steakhouse", "Cocktail Bar", "Coffee"],
  priceRange: "$$$",
  telephone: SITE.phone,
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address1,
    addressLocality: "Phoenix",
    addressRegion: "AZ",
    postalCode: "85004",
    addressCountry: "US",
  },
  acceptsReservations: SITE.reservations,
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "15:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "10:00", closes: "14:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "16:00", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday", "Saturday"], opens: "16:00", closes: "00:00" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${cormorant.variable} ${jost.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Nav />
        <main id="main" className="relative z-10">{children}</main>
        <Footer />
        <div className="cut-veil" aria-hidden="true" />
      </body>
    </html>
  );
}
