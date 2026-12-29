/**
 * Central company configuration.
 *
 * IMPORTANT: Only real, verified details belong here. Any field left empty is
 * hidden across the site and omitted from structured data, so nothing is ever
 * invented. Fill these in when the official details are confirmed.
 */
export const siteConfig = {
  name: "Devsoftic Technology",
  shortName: "Devsoftic",
  url: "https://devsoftic.com",
  locale: "en_US",
  /** Home page title in Google and when the site is shared. */
  seoTitle: "Devsoftic Technology | AI Development & Custom Software Solutions",
  tagline: "AI development & custom software",
  /** Home page description in Google. Keep it under about 160 characters. */
  description:
    "Devsoftic Technology builds AI solutions, custom software, web and mobile apps and SaaS platforms for businesses worldwide. Get a free consultation today.",
  shortDescription:
    "We design, build and scale digital products: custom software, web and mobile apps, AI automation and SaaS platforms.",

  logo: {
    mark: "/brand/devsoftic-mark.png",
    markWidth: 197,
    markHeight: 256,
    square: "/brand/devsoftic-icon-512.png",
  },

  /** Official contact details. Leave empty until confirmed. */
  contact: {
    email: "info@devsoftic.com" as string,
    phone: "+92 301 8814816" as string,
    /** International format without "+" or spaces, e.g. "923001234567". */
    whatsapp: "923018814816" as string,
    /** Physical address. Keep null unless there is a verified office address. */
    address: null as null | {
      street: string;
      city: string;
      region?: string;
      postalCode?: string;
      country: string;
    },
    hours: "" as string,
  },

  /** Official social profiles. Only listed when a URL is provided. */
  social: {
    linkedin: "" as string,
    facebook: "" as string,
    instagram: "" as string,
    x: "" as string,
    github: "" as string,
    youtube: "" as string,
  },

  /** Google tools. These codes are public, so they are safe to keep here. */
  google: {
    /** Google Analytics 4 measurement ID. Empty = analytics off. */
    analyticsId: "G-5V51VJR2LN" as string,
    /**
     * Google Tag Manager container. It already includes the Analytics ID above, so when
     * this is set only the container is loaded; loading both would count visits twice.
     */
    tagManagerId: "GTM-W7BJ2V5C" as string,
    /** Search Console code: the "content" value of its HTML tag. */
    siteVerification: "" as string,
  },

  /** Founding year, shown only when set. */
  foundingYear: 2017 as number | null,

  /** Founder, shown on the About page and in structured data. */
  founder: {
    name: "Fahad Bangash",
    role: "Founder and CEO",
    expertise: "Solution Architect",
    photo: "/brand/fahad-bangash.webp",
  },
} as const;

export type SiteConfig = typeof siteConfig;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

/** Already written in the visitor's WhatsApp when they open a chat from the site. */
export const whatsappMessage = `Hello Devsoftic Technology,

I visited your website and would like to book a free consultation about my project.

My name:
Company:
What I need:

I look forward to hearing from you.`;

export function whatsappLink(message = whatsappMessage) {
  const number = siteConfig.contact.whatsapp;
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function activeSocialLinks() {
  return Object.entries(siteConfig.social)
    .filter(([, url]) => Boolean(url))
    .map(([network, url]) => ({ network, url }));
}
