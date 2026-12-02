import type { Metadata } from "next";
import CareersContent from "@/components/careers/careersContent";
import { SITE_CONFIG } from "@/constants/site";
import { createBreadcrumbJsonLd, STUDIO_PUBLISHER_JSON_LD } from "@/lib/seo";

const careersDescription =
  "Join Studio Daivikah. Explore career opportunities, internships, and job openings in architecture, interior design, 3D visualization, and sustainable spatial design.";

export const metadata: Metadata = {
  title: `Careers | ${SITE_CONFIG.name}`,
  description: careersDescription,
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    title: `Careers | ${SITE_CONFIG.name}`,
    description: careersDescription,
    url: `${SITE_CONFIG.url}/careers`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `${SITE_CONFIG.name} Careers`,
  url: `${SITE_CONFIG.url}/careers`,
  description:
    "Career opportunities, internships, and job vacancies at Studio Daivikah.",
  publisher: STUDIO_PUBLISHER_JSON_LD,
};

const breadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Careers", path: "/careers" },
]);

export default function CareersPage() {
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
      <CareersContent />
    </>
  );
}
