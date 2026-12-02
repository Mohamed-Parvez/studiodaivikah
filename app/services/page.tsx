import type { Metadata } from "next";
import ServicesContent from "@/components/services/servicesContent";
import { SITE_CONFIG } from "@/constants/site";
import { SERVICES_SCHEMA_OFFERS } from "@/constants/services";
import { createBreadcrumbJsonLd, STUDIO_PUBLISHER_JSON_LD } from "@/lib/seo";

const servicesDescription =
  "Explore Studio Daivikah's architectural design, 3D modeling & visualization, interior architecture, urban planning, and project management services.";

export const metadata: Metadata = {
  title: "Architectural & Interior Services",
  description: servicesDescription,
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `Architectural & Interior Services | ${SITE_CONFIG.name}`,
    description: servicesDescription,
    url: `${SITE_CONFIG.url}/services`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Architectural & Interior Design",
  provider: STUDIO_PUBLISHER_JSON_LD,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Architectural & Design Services",
    itemListElement: SERVICES_SCHEMA_OFFERS.map((offer) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: offer.name,
        description: offer.description,
      },
    })),
  },
};

const breadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ServicesContent />
    </>
  );
}
