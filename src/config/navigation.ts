import { serviceList } from "@/content/service-list";

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { children?: (NavLink & { description?: string })[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: serviceList.map((s) => ({ label: s.navTitle, href: `/services/${s.slug}`, description: s.short })),
  },
  { label: "Industries", href: "/industries" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

/** Opens WhatsApp when a number is configured (see ConsultationLink), otherwise the contact page. */
export const consultationLabel = "Get a Free Consultation";

export const footerNav = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
  services: serviceList.slice(0, 7).map((s) => ({ label: s.navTitle, href: `/services/${s.slug}` })),
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
} satisfies Record<string, NavLink[]>;
