import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/data";
import { FloatingBackButton } from "@/components/BackButton";
import { Preloader } from "@/components/Preloader";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Aaditri Villa Inn – Varkala | A Premium Homestay in Kerala",
    template: "%s | Aaditri Villa Inn – Varkala",
  },
  description:
    "A peaceful, refined homestay in the heart of Varkala, Kerala by Sree Adhinath Group LLP. Enjoy spacious rooms, warm hospitality, AC, Wi-Fi, and easy access to Varkala Beach.",
  keywords: [
    "Aaditri Villa Inn",
    "Varkala homestay",
    "luxury homestay Varkala",
    "Varkala beach stay",
    "Kerala family homestay",
    "Sree Adhinath Group LLP",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: "Aaditri Villa Inn – Varkala | Refined Stay in Kerala",
    description:
      "Peaceful rooms, lush tropical veranda, modern comforts, and warm hospitality near Varkala Beach.",
    images: [
      {
        url: "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/hero-1.jpg",
        width: 1600,
        height: 900,
        alt: "Aaditri Villa Inn bedroom overlooking coconut palms in Varkala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aaditri Villa Inn – Varkala",
    description:
      "A peaceful stay in the heart of Varkala with modern comforts and warm Kerala hospitality.",
    images: ["https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/hero-1.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

const lodgingJsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: SITE_CONFIG.brandName,
  description:
    "A peaceful homestay in Varkala, Kerala by Sree Adhinath Group LLP featuring comfortable rooms, free Wi-Fi, air conditioning, dining on request, and parking.",
  url: SITE_CONFIG.siteUrl,
  telephone: SITE_CONFIG.phoneDisplay,
  email: SITE_CONFIG.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Varkala",
    addressLocality: "Varkala",
    addressRegion: "Kerala",
    postalCode: "695141",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 8.7379,
    longitude: 76.7163,
  },
  parentOrganization: {
    "@type": "Organization",
    name: SITE_CONFIG.parentBrand,
    url: SITE_CONFIG.mainSiteUrl,
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parking Facility", value: true },
    { "@type": "LocationFeatureSpecification", name: "Breakfast on Request", value: true },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${inter.variable}`}
    >
      <body className="bg-brand-cream text-brand-text antialiased selection:bg-brand-bronze selection:text-white">
        <Preloader />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingJsonLd) }}
        />
        {children}
        <FloatingBackButton />
      </body>
    </html>
  );
}
