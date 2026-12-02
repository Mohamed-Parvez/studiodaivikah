/**
 * Detailed rich content attached to a portfolio project or blog article.
 */
export interface BlogContent {
  id: string;
  projectId: string;
  paragraphs: string[];
  images: string[];
  createdAt: string;
  updatedAt: string;
}

/** Lightweight subset of blog content returned on listing endpoints. */
export type BlogContentSummary = Pick<BlogContent, "id" | "paragraphs" | "images">;

/** Portfolio project entity (maps to Prisma `Project`). */
export interface PortfolioProject {
  id: string;
  type: string;
  title: string;
  image: string;
  isHidden?: boolean;
  createdAt: string;
  updatedAt?: string;
  blog?: BlogContent | BlogContentSummary;
}

/** Editorial blog article entity (maps to Prisma `Project2`). */
export interface BlogProject {
  id: string;
  title: string;
  image: string;
  type?: string;
  isHidden?: boolean;
  createdAt: string;
  updatedAt?: string;
  blog?: BlogContent | BlogContentSummary;
  blog2?: BlogContent | BlogContentSummary;
}

/** Form payload for adding/editing a portfolio project. */
export interface PortfolioFormData {
  type: string;
  title: string;
  image: string;
}

/** Form payload for adding/editing a blog article. */
export interface BlogArticleFormData {
  title: string;
  image: string;
}

/** Form payload for editing rich paragraphs and gallery images. */
export interface RichContentFormData {
  paragraphs: string[];
  images: string[];
}

/** Featured press / news item (maps to Prisma `News`). */
export interface NewsItem {
  id: string;
  src: string;
  title: string;
  image: string;
  isHidden?: boolean;
  createdAt: string;
  updatedAt?: string;
}

/** Form payload for creating/editing a featured news item. */
export interface NewsFormData {
  src: string;
  title: string;
  image: string;
}

/** Publication entry (maps to Prisma `Publication`). */
export interface PublicationItem {
  id: string;
  title: string;
  description: string;
  link: string;
  image?: string | null;
  isHidden?: boolean;
  createdAt: string;
  updatedAt?: string;
}

/** Form payload for creating/editing a publication. */
export interface PublicationFormData {
  title: string;
  description: string;
  link: string;
  image: string;
}

/** Showcase gallery image (maps to Prisma `Showcase`). */
export interface GalleryImage {
  id: string;
  image: string;
  isHidden?: boolean;
  createdAt: string;
  updatedAt?: string;
}

/** Team member profile (maps to Prisma `Team`). */
export interface TeamMember {
  id: string;
  image: string;
  name?: string;
  role?: string;
  description?: string | null;
  isHidden?: boolean;
  createdAt: string;
  updatedAt?: string;
}

/** Service item rendered in the services accordion sections. */
export interface ServiceItem {
  id: string;
  title: string;
  content: string;
}

/** Milestone entry displayed in the studio timeline on the About page. */
export interface TimelineEvent {
  id: number;
  date: string;
  title: string;
  description: string;
  type: "milestone" | "completion";
  image: string;
  blurDataURL?: string;
}
