import { MetadataRoute } from "next";
import prisma from "@/lib/Client";
import { SITE_CONFIG } from "@/constants/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url;

  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/featured`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/publications`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  let portfolioRoutes: MetadataRoute.Sitemap = [];
  let blogRoutes: MetadataRoute.Sitemap = [];

  try {
    const projects = await prisma.project.findMany({
      where: { isHidden: false },
      select: { id: true, updatedAt: true },
    });
    portfolioRoutes = projects.map((p) => ({
      url: `${baseUrl}/portfolio/${p.id}`,
      lastModified: p.updatedAt || new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  } catch {
    console.warn("Sitemap: Database not reachable for portfolio routes.");
  }

  try {
    const blogs = await prisma.project2.findMany({
      where: { isHidden: false },
      select: { id: true, updatedAt: true },
    });
    blogRoutes = blogs.map((b) => ({
      url: `${baseUrl}/blog/${b.id}`,
      lastModified: b.updatedAt || new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  } catch {
    console.warn("Sitemap: Database not reachable for blog routes.");
  }

  return [...staticRoutes, ...portfolioRoutes, ...blogRoutes];
}
