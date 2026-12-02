import type { Metadata } from "next";
import { Jost } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import {
  SITE_CONFIG,
  SITE_NAVIGATION_SCHEMA_ITEMS,
  SOCIAL_SAME_AS,
} from "@/constants/site";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [...SITE_CONFIG.keywords],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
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
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.images.ogShare,
        width: 1200,
        height: 630,
        alt: "Studio Daivikah Architecture Logo Preview",
        type: "image/png",
      },
      {
        url: SITE_CONFIG.images.preview,
        width: 1200,
        height: 630,
        alt: "Studio Daivikah Logo Preview",
        type: "image/png",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.images.ogShare],
  },
  other: {
    "og:image": SITE_CONFIG.images.ogShare,
    "og:image:secure_url": SITE_CONFIG.images.ogShare,
    "og:image:type": "image/png",
    "og:image:width": "1200",
    "og:image:height": "630",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.url}/#website`,
      url: SITE_CONFIG.url,
      name: SITE_CONFIG.name,
      alternateName: [...SITE_CONFIG.alternateNames],
      description: SITE_CONFIG.description,
      publisher: {
        "@id": `${SITE_CONFIG.url}/#organization`,
      },
    },
    {
      "@type": "ArchitecturalStudio",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: {
        "@type": "ImageObject",
        url: SITE_CONFIG.images.logo,
      },
      image: SITE_CONFIG.images.preview,
      description: SITE_CONFIG.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.address.streetAddress,
        addressLocality: SITE_CONFIG.address.locality,
        addressRegion: SITE_CONFIG.address.region,
        postalCode: SITE_CONFIG.address.postalCode,
        addressCountry: SITE_CONFIG.address.country,
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE_CONFIG.contact.phoneInternational,
        contactType: "customer service",
        email: SITE_CONFIG.contact.email,
      },
      sameAs: SOCIAL_SAME_AS,
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_CONFIG.url}/#sitenavigation`,
      name: "Primary Navigation",
      itemListElement: SITE_NAVIGATION_SCHEMA_ITEMS.map((item) => ({
        "@type": "SiteNavigationElement",
        ...item,
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/images/herobg.webp" type="image/webp" fetchPriority="high" />
        <meta property="og:image" content={SITE_CONFIG.images.ogShare} />
        <meta property="og:image:secure_url" content={SITE_CONFIG.images.ogShare} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${jost.className} min-h-screen w-full flex flex-col items-center overflow-x-hidden bg-white`}>
        <main className="w-full flex flex-col items-center">
          {children}
        </main>
        <Analytics />
      </body>
    </html>
  );
}
