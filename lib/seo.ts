import { SITE_CONFIG } from "@/constants/site";
import type { BreadcrumbEntry } from "@/types";

/**
 * Generates a Schema.org `BreadcrumbList` JSON-LD payload for subpages.
 */
export function createBreadcrumbJsonLd(items: BreadcrumbEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.path === "/" ? SITE_CONFIG.url : `${SITE_CONFIG.url}${entry.path}`,
    })),
  };
}

/** Shared Schema.org publisher entity for studio pages. */
export const STUDIO_PUBLISHER_JSON_LD = {
  "@type": "ArchitecturalStudio",
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
} as const;

/** Shared robots directive to exclude detail routes from Google Search while keeping links crawlable. */
export const NOINDEX_FOLLOW_ROBOTS = {
  index: false,
  follow: true,
  googleBot: {
    index: false,
    follow: true,
  },
} as const;
