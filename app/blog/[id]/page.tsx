import type { Metadata } from "next";
import prisma from "@/lib/Client";
import BlogDetailContent from "@/components/blog/blogDetailContent";
import { SITE_CONFIG } from "@/constants/site";
import { STUDIO_PUBLISHER_JSON_LD } from "@/lib/seo";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  try {
    const project = await prisma.project2.findUnique({
      where: { id },
      include: { blog2: true },
    });

    if (!project) {
      return {
        title: "Article Not Found",
        robots: {
          index: false,
          follow: true,
        },
      };
    }

    const title = `${project.title.toUpperCase()}`;
    const description =
      project.blog2?.paragraphs?.[0]?.slice(0, 160) ||
      `Read ${project.title} on ${SITE_CONFIG.name} Blog.`;
    const image = project.blog2?.images?.[0] || project.image || "/images/preview.png";

    return {
      title,
      description,
      robots: {
        index: false,
        follow: true,
        googleBot: {
          index: false,
          follow: true,
        },
      },
      alternates: {
        canonical: `/blog/${id}`,
      },
      openGraph: {
        title: `${title} | ${SITE_CONFIG.name}`,
        description,
        url: `${SITE_CONFIG.url}/blog/${id}`,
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
  } catch {
    return {
      title: "Blog Article",
      robots: {
        index: false,
        follow: true,
      },
    };
  }
}

export default async function BlogDetailPage({ params }: Props) {
  const { id } = await params;
  let jsonLd = null;

  try {
    const project = await prisma.project2.findUnique({
      where: { id },
      include: { blog2: true },
    });

    if (project) {
      jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: project.title,
        image: project.blog2?.images || [project.image],
        datePublished: project.createdAt,
        dateModified: project.updatedAt,
        author: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
        },
        publisher: {
          ...STUDIO_PUBLISHER_JSON_LD,
          "@type": "Organization",
          logo: {
            "@type": "ImageObject",
            url: SITE_CONFIG.images.logo,
          },
        },
        articleBody: project.blog2?.paragraphs?.join(" ") || "",
      };
    }
  } catch {
    // fine if DB not initialized locally
  }

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <BlogDetailContent />
    </>
  );
}
