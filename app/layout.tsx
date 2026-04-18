import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AppShell from "./components/AppShell";

const SITE_URL = "https://mea-energy.com";
const SITE_NAME = "MEA Energy";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2E6B4F",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MEA Energy | Keeps Nigeria and West Africa Energised",
    template: "%s | MEA Energy",
  },
  description:
    "MEA Energy is a resourceful global energy partner delivering oil & gas solutions, storage infrastructure, and fuel specialties across Nigeria, West Africa, and beyond. Facilitating the energy transition through strategic alliances and commercial excellence.",
  keywords: [
    "MEA Energy",
    "oil and gas Nigeria",
    "energy company West Africa",
    "oil trading Africa",
    "gas storage infrastructure Nigeria",
    "fuel supply West Africa",
    "LPG distribution Nigeria",
    "energy transition Africa",
    "petroleum products Nigeria",
    "energy partner Africa",
    "oil and gas storage",
    "fuel specialties",
    "energy solutions",
    "sustainable energy Africa",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "MEA Energy | Keeps Nigeria and West Africa Energised",
    description:
      "A resourceful global energy partner delivering oil & gas solutions, storage infrastructure, and fuel specialties across Nigeria, West Africa, and beyond.",
    images: [
      {
        url: "https://res.cloudinary.com/dz7c3ar3k/image/upload/v1776116514/pexels-tomfisk-3840441_kiniba.jpg",
        width: 1200,
        height: 630,
        alt: "MEA Energy - Keeps Nigeria and West Africa Energised",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MEA Energy | Keeps Nigeria and West Africa Energised",
    description:
      "A resourceful global energy partner delivering oil & gas solutions, storage infrastructure, and fuel specialties across Nigeria and West Africa.",
    images: [
      "https://res.cloudinary.com/dz7c3ar3k/image/upload/v1776116514/pexels-tomfisk-3840441_kiniba.jpg",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

// JSON-LD Organization Schema
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MEA Energy",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "A resourceful global energy partner delivering oil & gas solutions, storage infrastructure, and fuel specialties across Nigeria, West Africa, and beyond.",
  foundingDate: "2016",
  sameAs: [
    "https://www.linkedin.com/company/mea-energy",
    "https://www.facebook.com/meaenergy",
    "https://twitter.com/meaenergy",
  ],
  address: {
    "@type": "PostalAddress",
    addressRegion: "West Africa",
    addressCountry: "NG",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+234-0-123-456-7890",
    contactType: "customer service",
    email: "info@mea-energy.com",
    areaServed: ["NG", "GH", "SN"],
    availableLanguage: "English",
  },
  industry: "Oil & Gas",
  knowsAbout: [
    "Oil Trading",
    "Gas Storage",
    "Fuel Specialties",
    "LPG Distribution",
    "Energy Transition",
    "Supply Chain Management",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased overflow-x-hidden">
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body
        className={`min-h-full flex flex-col bg-white text-zinc-900 ${inter.className}`}
      >
        <AppShell>
          <Header />
          <main className="grow">{children}</main>
          <Footer />
        </AppShell>
      </body>
    </html>
  );
}
