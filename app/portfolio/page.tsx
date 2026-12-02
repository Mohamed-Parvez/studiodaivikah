import type { Metadata } from "next";
import PortfolioContent from "@/components/portfolio/portfolioContent";
import { SITE_CONFIG } from "@/constants/site";
import { createBreadcrumbJsonLd, STUDIO_PUBLISHER_JSON_LD } from "@/lib/seo";

const portfolioDescription =
  "Explore Studio Daivikah's portfolio of architectural, interior design, 3D visualization, and sustainable construction projects.";

export const metadata: Metadata = {
  title: "Architecture & Design Portfolio",
  description: portfolioDescription,
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: `Architecture & Design Portfolio | ${SITE_CONFIG.name}`,
    description: portfolioDescription,
    url: `${SITE_CONFIG.url}/portfolio`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `${SITE_CONFIG.name} Portfolio`,
  url: `${SITE_CONFIG.url}/portfolio`,
  description:
    "A showcase of architectural, interior design, and 3D modeling projects by Studio Daivikah.",
  publisher: STUDIO_PUBLISHER_JSON_LD,
};

const breadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/portfolio" },
]);

export default function PortfolioPage() {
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
      <PortfolioContent />
    </>
  );
}
