/** Primary header navigation link item. */
export interface NavItem {
  name: string;
  href: string;
}

/** Link item rendered in the footer columns. */
export interface FooterLinkItem {
  id: number;
  label: string;
  href: string;
}

/** Single formatted line of the studio street address. */
export interface AddressLine {
  id: number;
  label: string;
}

/** Social profile metadata shared across navbar, hero, footer, and schema. */
export interface SocialLinkItem {
  key: string;
  label: string;
  href: string;
  icon: string;
}

/** Interactive category filter pill item. */
export interface FilterButton {
  id: number;
  label: string;
}

/** Breadcrumb node used for Schema.org BreadcrumbList generation. */
export interface BreadcrumbEntry {
  name: string;
  path: string;
}

/** Site navigation entry used in root Schema.org SiteNavigationElement graph. */
export interface SiteNavigationEntry {
  position: number;
  name: string;
  description: string;
  url: string;
}
