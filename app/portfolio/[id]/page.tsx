import type { Metadata } from "next";
import prisma from "@/lib/Client";
import PortfolioDetailContent from "@/components/portfolio/portfolioDetailContent";
import { SITE_CONFIG } from "@/constants/site";
import { NOINDEX_FOLLOW_ROBOTS, STUDIO_PUBLISHER_JSON_LD } from "@/lib/seo";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  try {
    const project = await prisma.project.findUnique({
      where: { id },
      include: { blog: true },
    });

    if (!project) {
      return {
        title: "Project Not Found",
        robots: NOINDEX_FOLLOW_ROBOTS,
      };
    }

    const title = `${project.title.toUpperCase()}`;
    const description =
      project.blog?.paragraphs?.[0]?.slice(0, 160) ||
      `${project.title} (${project.type}) by ${SITE_CONFIG.name}.`;
    const image = project.image || "/images/preview.png";

    return {
      title,
      description,
      robots: NOINDEX_FOLLOW_ROBOTS,
      alternates: {
        canonical: `/portfolio/${id}`,
      },
      openGraph: {
        title: `${title} | ${SITE_CONFIG.name}`,
        description,
        url: `${SITE_CONFIG.url}/portfolio/${id}`,
        type: "article",
        images: [{ url: image, alt: project.title }],
      },
      twitter: {
        card: "summary_large_image",
        title: `${title} | ${SITE_CONFIG.name}`,
        description,
        images: [image],
      },
    };
  } catch (error) {
    console.warn("generateMetadata portfolio error:", error);
    return {
      title: "Portfolio Project",
      robots: NOINDEX_FOLLOW_ROBOTS,
    };
  }
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { id } = await params;
  let jsonLd = null;

  try {
    const project = await prisma.project.findUnique({
      where: { id },
      include: { blog: true },
    });

    if (project) {
      jsonLd = {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        genre: project.type,
        image: project.image,
        dateCreated: project.createdAt,
        creator: STUDIO_PUBLISHER_JSON_LD,
        description: project.blog?.paragraphs?.[0] || `${project.title} project`,
      };
    }
  } catch (error) {
    console.warn("Portfolio JSON-LD error:", error);
  }

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <PortfolioDetailContent />
    </>
  );
}
