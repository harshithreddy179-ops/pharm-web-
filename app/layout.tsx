import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import { site, fullAddress } from "@/lib/site";
import Motion from "@/components/Motion";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Keerthy Medical Stores, Karimnagar | 24-Hour Pharmacy, 20% Off on Medicines",
  description: `Open 24 hours, 7 days a week. 20% off on medicines and free door delivery. Order medicines on WhatsApp or call ${site.phone.display}. ${fullAddress}.`,
  openGraph: {
    title: "Keerthy Medical Stores, Karimnagar: open 24 hours, 20% off on medicines",
    description: "24-hour pharmacy on Ambedkar Road, Karimnagar. 20% off on medicines, free door delivery.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Pharmacy",
  name: `${site.name}, ${site.branch}`,
  legalName: site.legalName,
  telephone: site.phone.tel,
  url: site.url,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.pin,
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={jakarta.variable}>
      <head>
        {/* Enables reveal-on-scroll styles only when JS runs, so content never stays hidden */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-green-800 focus:shadow"
        >
          Skip to content
        </a>
        <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-[55] h-1 bg-gradient-to-r from-brand-500 to-brand-700" />
        {children}
        <Motion />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
