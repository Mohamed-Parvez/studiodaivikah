import type { Metadata } from "next";
import PortfolioContent from "@/components/portfolio/portfolioContent";
import prisma from "@/lib/Client";
import { SITE_CONFIG } from "@/constants/site";
import { createBreadcrumbJsonLd, STUDIO_PUBLISHER_JSON_LD } from "@/lib/seo";
import type { PortfolioProject } from "@/types";

export const revalidate = 60;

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

export default async function PortfolioPage() {
  let initialProjects: PortfolioProject[] = [];

  try {
    const projects = await prisma.project.findMany({
      where: { isHidden: false },
      orderBy: { createdAt: "desc" },
      include: {
        blog: {
          select: {
            id: true,
            paragraphs: true,
            images: true,
          },
        },
      },
    });

    initialProjects = projects.map((project) => ({
      id: project.id,
      type: project.type,
      title: project.title,
      image: project.image,
      isHidden: project.isHidden,
      createdAt: project.createdAt.toISOString(),
      updatedAt: project.updatedAt.toISOString(),
      blog: project.blog
        ? {
            id: project.blog.id,
            paragraphs: project.blog.paragraphs,
            images: project.blog.images,
          }
        : undefined,
    }));
  } catch (error) {
    console.warn("PortfolioPage SSR fetch error:", error);
  }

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
      <PortfolioContent initialProjects={initialProjects} />
    </>
  );
}
