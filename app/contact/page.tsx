import type { Metadata } from "next";
import ContactContent from "@/components/contact/contactContent";
import { SITE_CONFIG } from "@/constants/site";
import { createBreadcrumbJsonLd } from "@/lib/seo";

const contactDescription =
  "Get in touch with Studio Daivikah. Request an architectural consultation, inquire about interior design services, or discuss your upcoming project.";

export const metadata: Metadata = {
  title: "Contact Us | Architectural Consultation",
  description: contactDescription,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact Us | Architectural Consultation | ${SITE_CONFIG.name}`,
    description: contactDescription,
    url: `${SITE_CONFIG.url}/contact`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact ${SITE_CONFIG.name}`,
  url: `${SITE_CONFIG.url}/contact`,
  mainEntity: {
    "@type": "ArchitecturalStudio",
    name: SITE_CONFIG.name,
    telephone: SITE_CONFIG.contact.phoneInternational,
    email: SITE_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.locality,
      addressRegion: SITE_CONFIG.address.region,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
  },
};

const breadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
]);

export default function ContactPage() {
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
      <ContactContent />
    </>
  );
}
