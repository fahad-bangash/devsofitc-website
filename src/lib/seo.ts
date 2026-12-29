import type { Metadata } from "next";
import { pageKeywords, siteKeywords } from "@/content/keywords";
import { postImage } from "@/lib/article";
import { absoluteUrl, activeSocialLinks, siteConfig } from "@/config/site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Use the title verbatim instead of appending the brand template. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
};

/** Builds consistent per-page metadata: canonical, Open Graph and X/Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex,
}: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.shortName}`;
  // Default social image. Routes with their own opengraph-image file override it.
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.name }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    // Pages without their own list, such as the legal pages, get no keywords tag.
    keywords: pageKeywords[path] ?? (path === "/" ? siteKeywords : undefined),
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images,
      ...(type === "article" ? { publishedTime, modifiedTime, tags: pageKeywords[path] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/* ---------------------------- JSON-LD builders ---------------------------- */

const orgId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;

export function organizationSchema() {
  const { contact, foundingYear, founder } = siteConfig;
  const sameAs = activeSocialLinks().map((s) => s.url);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.logo.square),
    image: absoluteUrl(siteConfig.logo.square),
    description: siteConfig.description,
    areaServed: "Worldwide",
    knowsAbout: [
      "Custom Software Development",
      "Web Application Development",
      "Mobile App Development",
      "Artificial Intelligence",
      "SaaS Development",
      "Cloud Computing",
    ],
    ...(sameAs.length ? { sameAs } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.phone || contact.email
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            ...(contact.phone ? { telephone: contact.phone } : {}),
            ...(contact.email ? { email: contact.email } : {}),
            areaServed: "Worldwide",
            availableLanguage: "English",
          },
        }
      : {}),
    founder: {
      "@type": "Person",
      name: founder.name,
      image: absoluteUrl(founder.photo),
      jobTitle: [founder.role, founder.expertise],
    },
    ...(foundingYear ? { foundingDate: String(foundingYear) } : {}),
    ...(contact.address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: contact.address.street,
            addressLocality: contact.address.city,
            addressRegion: contact.address.region,
            postalCode: contact.address.postalCode,
            addressCountry: contact.address.country,
          },
        }
      : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: siteConfig.url,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    publisher: { "@id": orgId },
    inLanguage: "en",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema(service: { title: string; metaDescription: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { "@id": orgId },
    areaServed: "Worldwide",
  };
}

export function serviceListSchema(services: { title: string; slug: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.title,
      url: absoluteUrl(`/services/${s.slug}`),
    })),
  };
}

/** For the About and Contact pages. */
export function companyPageSchema(type: "AboutPage" | "ContactPage", path: string) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    url: absoluteUrl(path),
    mainEntity: { "@id": orgId },
    isPartOf: { "@id": websiteId },
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function blogSchema(posts: { title: string; slug: string; publishedAt: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${siteConfig.shortName} blog`,
    url: absoluteUrl("/blog"),
    publisher: { "@id": orgId },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: absoluteUrl(`/blog/${p.slug}`),
      datePublished: p.publishedAt,
    })),
  };
}

export function articleSchema(post: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  category: string;
}) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(postImage(post.slug)),
    articleSection: post.category,
    keywords: pageKeywords[`/blog/${post.slug}`],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: { "@type": "Organization", name: post.author, url: siteConfig.url },
    publisher: { "@id": orgId },
    inLanguage: "en",
  };
}
