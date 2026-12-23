import { siteConfig, getSiteUrl } from "@/config/site";
import { professionalSummary } from "@/data/resume";

export function getPersonJsonLd() {
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Full Stack Developer",
    description: professionalSummary,
    url,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    sameAs: [siteConfig.linkedin, siteConfig.github],
  };
}

export function getWebsiteJsonLd() {
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.title,
    url,
    description: siteConfig.description,
    inLanguage: "en",
  };
}
