import type { Metadata } from "next";
import BlogContent from "@/components/blog/blogContent";
import { SITE_CONFIG } from "@/constants/site";
import { createBreadcrumbJsonLd, STUDIO_PUBLISHER_JSON_LD } from "@/lib/seo";

const blogDescription =
  "Read the latest architectural insights, design trends, interior inspirations, and project stories from Studio Daivikah.";

export const metadata: Metadata = {
  title: "Architectural Articles & Design Blog",
  description: blogDescription,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `Architectural Articles & Design Blog | ${SITE_CONFIG.name}`,
    description: blogDescription,
    url: `${SITE_CONFIG.url}/blog`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: `${SITE_CONFIG.name} Blog`,
  url: `${SITE_CONFIG.url}/blog`,
  description:
    "Architectural design insights, project stories, and spatial design trends.",
  publisher: STUDIO_PUBLISHER_JSON_LD,
};

const breadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
]);

export default function BlogPage() {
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
      <BlogContent />
    </>
  );
}
