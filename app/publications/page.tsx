import type { Metadata } from "next";
import PublicationsContent from "@/components/publications/publicationsContent";
import { SITE_CONFIG } from "@/constants/site";
import { createBreadcrumbJsonLd, STUDIO_PUBLISHER_JSON_LD } from "@/lib/seo";

const publicationsDescription =
  "Explore Studio Daivikah publications, press features, external articles, and published architectural works.";

export const metadata: Metadata = {
  title: `Publications | ${SITE_CONFIG.name}`,
  description: publicationsDescription,
  alternates: {
    canonical: "/publications",
  },
  openGraph: {
    title: `Publications | ${SITE_CONFIG.name}`,
    description: publicationsDescription,
    url: `${SITE_CONFIG.url}/publications`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `${SITE_CONFIG.name} Publications`,
  url: `${SITE_CONFIG.url}/publications`,
  description:
    "External publication features, articles, and press mentions of Studio Daivikah.",
  publisher: STUDIO_PUBLISHER_JSON_LD,
};

const breadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Publications", path: "/publications" },
]);

export default function PublicationsPage() {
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
      <PublicationsContent />
    </>
  );
}
