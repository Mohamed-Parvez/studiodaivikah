import type {
  AddressLine,
  FooterLinkItem,
  NavItem,
  SiteNavigationEntry,
  SocialLinkItem,
} from "@/types";

/** Central brand, contact, SEO, and location metadata for Studio Daivikah. */
export const SITE_CONFIG = {
  name: "Studio Daivikah",
  shortName: "SDH",
  tagline: "Concept to Creation",
  url: "https://studiodaivikah.com",
  title: "Architecture and Interior Design firm | Studio Daivikah | Chennai",
  description:
    "Studio Daivikah is an architecture and design firm based in Chennai, India. Founded in 2022, the studio has a growing portfolio of projects in the residential, institutional and commercial sectors.",
  alternateNames: [
    "Studio Daivikah Architecture",
    "SDH",
    "Studio Daivikah Chennai",
  ],
  keywords: [
    "Studio Daivikah",
    "Architectural Design",
    "Interior Design",
    "3D Visualization",
    "3D Modeling",
    "Urban Planning",
    "Project Management",
    "Sustainable Architecture",
    "Chennai Architect",
    "Architecture Studio India",
    "Turnkey Construction",
    "Residential Architecture",
    "Commercial Design",
  ],
  images: {
    ogShare: "https://studiodaivikah.com/images/og-share.png",
    preview: "https://studiodaivikah.com/images/preview.png",
    logo: "https://studiodaivikah.com/images/logo.png",
    localLogo: "/images/logo.png",
  },
  contact: {
    email: "studiodavikah@gmail.com",
    phoneDisplay: "+91 75502 37036",
    phoneHref: "tel:+917550237036",
    phoneInternational: "+91-7550237036",
    whatsappHref: "https://wa.me/917550237036?text=Hello%20Studio%20Daivikah",
    whatsappMaintenanceHref:
      "https://wa.me/917550237036?text=Hello%20Studio%20Daivikah%2C%20I%20saw%20the%20website%20is%20under%20maintenance",
  },
  address: {
    streetAddress: "36, Surapet main road, Puthagaram",
    locality: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600099",
    country: "IN",
    shortDisplay: "Surapet Main Rd, Chennai, TN",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.8267661251655!2d80.1879085!3d13.0446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526f446a1c3187%3A0x2e7c8b4f3e7c8b4f!2sSurapet%20Main%20Rd%2C%20Puthagaram%2C%20Chennai%2C%20Tamil%20Nadu%20600099!5e0!3m2!1sen!2sin!4v1691234567890!5m2!1sen!2sin",
  },
  mission: "Bringing visionary architecture to life for today's evolving lifestyles.",
  vision: "Where modern thinking meets classic roots to shape enduring design.",
  copyright: "STUDIO DAIVIKAH. ALL RIGHTS RESERVED",
} as const;

/** Studio social links shared across navigation bars, hero, contact, and footer. */
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    key: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/studio-daivikah/",
    icon: "/icons/linkedin_filled.svg",
  },
  {
    key: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/studio.daivikah?igsh=NHFnbjJ2cmpxYXRh&utm_source=qr",
    icon: "/icons/instagram_filled.svg",
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    href: SITE_CONFIG.contact.whatsappHref,
    icon: "/icons/whatsapp_filled.svg",
  },
  {
    key: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/share/15spjwC4w9/?mibextid=wwXIfr",
    icon: "/icons/facebook_filled.svg",
  },
  {
    key: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@StudioDaivikah",
    icon: "/icons/youtube_filled.svg",
  },
];

/** Canonical social URLs for Schema.org sameAs property. */
export const SOCIAL_SAME_AS: string[] = [
  "https://www.linkedin.com/company/studio-daivikah/",
  "https://www.instagram.com/studio.daivikah",
  "https://www.facebook.com/share/15spjwC4w9/",
  "https://www.youtube.com/@StudioDaivikah",
];

/** Footer text links matching historic footer display labels and ordering. */
export const FOOTER_SOCIAL_TEXT_LINKS: FooterLinkItem[] = [
  { id: 1, label: "Linkedin", href: "https://www.linkedin.com/company/studio-daivikah/" },
  { id: 2, label: "Whatsapp", href: SITE_CONFIG.contact.whatsappHref },
  { id: 3, label: "Instagram", href: "https://www.instagram.com/studio.daivikah" },
  { id: 4, label: "Facebook", href: "https://www.facebook.com/share/15spjwC4w9/?mibextid=wwXIfr" },
  { id: 5, label: "YouTube", href: "https://www.youtube.com/@StudioDaivikah" },
];

/** Primary header navigation items shared by desktop and mobile navbars. */
export const NAV_ITEMS: NavItem[] = [
  { name: "HOME", href: "/" },
  { name: "ABOUT US", href: "/about" },
  { name: "SERVICES", href: "/services" },
  { name: "PORTFOLIO", href: "/portfolio" },
  { name: "BLOG", href: "/blog" },
  { name: "FEATURED", href: "/featured" },
  { name: "PUBLICATIONS", href: "/publications" },
  { name: "CAREERS", href: "/careers" },
  { name: "CONTACT", href: "/contact" },
];

/** Formatted address lines rendered in the footer contact column. */
export const FOOTER_ADDRESS_LINES: AddressLine[] = [
  { id: 2, label: "36, Surapet main road," },
  { id: 3, label: "Puthagaram" },
  { id: 4, label: "Chennai - 600099" },
  { id: 5, label: "Tamil Nadu" },
];

/** Project disciplines listed in the footer projects column. */
export const FOOTER_PROJECT_LINKS: FooterLinkItem[] = [
  { id: 2, label: "All Projects", href: "/portfolio" },
  { id: 3, label: "Architecture", href: "/portfolio" },
  { id: 4, label: "Interior Design", href: "/portfolio" },
  { id: 5, label: "Visualization", href: "/portfolio" },
  { id: 6, label: "Project Management", href: "/portfolio" },
  { id: 7, label: "Sustainability", href: "/portfolio" },
];

/** Quick page links rendered in the footer links column. */
export const FOOTER_PAGE_LINKS: FooterLinkItem[] = [
  { id: 2, href: "/", label: "Home" },
  { id: 3, href: "/contact", label: "Contact" },
  { id: 4, href: "/services", label: "Our Services" },
  { id: 5, href: "/about", label: "About Us" },
  { id: 6, href: "/portfolio", label: "Portfolio" },
  { id: 7, href: "/blog", label: "Blog" },
  { id: 8, href: "/careers", label: "Careers" },
  { id: 9, href: "/featured", label: "Featured" },
  { id: 10, href: "/publications", label: "Publications" },
];

/** Structured sitelink items declared in Schema.org SiteNavigationElement. */
export const SITE_NAVIGATION_SCHEMA_ITEMS: SiteNavigationEntry[] = [
  {
    position: 1,
    name: "About",
    description:
      "Studio Daivikah is a multidisciplinary architectural firm specializing in residential, commercial, sustainable design and renovation projects.",
    url: `${SITE_CONFIG.url}/about`,
  },
  {
    position: 2,
    name: "Services",
    description:
      "Architectural design, interior architecture, 3D visualization, and turnkey project management.",
    url: `${SITE_CONFIG.url}/services`,
  },
  {
    position: 3,
    name: "Portfolio",
    description:
      "Explore curated residential, commercial, and interior architecture projects.",
    url: `${SITE_CONFIG.url}/portfolio`,
  },
  {
    position: 4,
    name: "Contact",
    description:
      "Get in touch with Studio Daivikah to request an architectural consultation or inquire about services.",
    url: `${SITE_CONFIG.url}/contact`,
  },
];
