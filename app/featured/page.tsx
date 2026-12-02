import type { Metadata } from "next";
import FeaturedContent from "@/components/featured/featuredContent";
import { SITE_CONFIG } from "@/constants/site";
import { createBreadcrumbJsonLd, STUDIO_PUBLISHER_JSON_LD } from "@/lib/seo";

const featuredDescription =
  "Explore Studio Daivikah features. Read press coverage, media features, architectural announcements, and milestones.";

export const metadata: Metadata = {
  title: `Featured | ${SITE_CONFIG.name}`,
  description: featuredDescription,
  alternates: {
    canonical: "/featured",
  },
  openGraph: {
    title: `Featured | ${SITE_CONFIG.name}`,
    description: featuredDescription,
    url: `${SITE_CONFIG.url}/featured`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `${SITE_CONFIG.name} Featured Media & Press`,
  url: `${SITE_CONFIG.url}/featured`,
  description:
    "Press coverage, media features, and news coverage of Studio Daivikah.",
  publisher: STUDIO_PUBLISHER_JSON_LD,
};

const breadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Featured", path: "/featured" },
]);

export default function FeaturedPage() {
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
      <FeaturedContent />
    </>
  );
}
