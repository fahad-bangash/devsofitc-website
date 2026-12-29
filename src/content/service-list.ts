import {
  AppWindow,
  Bot,
  BrainCircuit,
  Cable,
  Cloud,
  CodeXml,
  Globe,
  Layers,
  PenTool,
  ShoppingBag,
  Smartphone,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

/**
 * Lightweight service index used by navigation, cards and links.
 * Full page content lives in `services.ts` so the header bundle stays small.
 *
 * NOTE: confirm this list matches Devsoftic's actual offerings. Removing an
 * entry here removes its card, nav link, page and sitemap entry.
 */
export type ServiceSummary = {
  slug: string;
  title: string;
  navTitle: string;
  short: string;
  icon: LucideIcon;
  category: "build" | "intelligence" | "growth";
};

export const serviceList: ServiceSummary[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    navTitle: "Custom Software",
    short: "Software shaped around your workflows, data and goals, not the other way around.",
    icon: CodeXml,
    category: "build",
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    navTitle: "Web Applications",
    short: "Fast, secure and scalable web apps, from customer portals to internal platforms.",
    icon: AppWindow,
    category: "build",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    navTitle: "Mobile Apps",
    short: "iOS and Android apps with native-quality performance and a polished experience.",
    icon: Smartphone,
    category: "build",
  },
  {
    slug: "ai-machine-learning",
    title: "AI & Machine Learning Solutions",
    navTitle: "AI & Machine Learning",
    short: "Practical AI that predicts, classifies and recommends, built into real products.",
    icon: BrainCircuit,
    category: "intelligence",
  },
  {
    slug: "ai-chatbots-automation",
    title: "AI Chatbots & Automation",
    navTitle: "AI Chatbots & Automation",
    short: "Assistants and automated workflows that answer faster and remove repetitive work.",
    icon: Bot,
    category: "intelligence",
  },
  {
    slug: "saas-development",
    title: "SaaS Product Development",
    navTitle: "SaaS Development",
    short: "Multi-tenant SaaS products with billing, onboarding and analytics built in.",
    icon: Layers,
    category: "build",
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    navTitle: "E-commerce",
    short: "Online stores and marketplaces engineered for speed, trust and conversion.",
    icon: ShoppingBag,
    category: "growth",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    navTitle: "UI/UX Design",
    short: "Research-led interfaces that are clear, accessible and a pleasure to use.",
    icon: PenTool,
    category: "build",
  },
  {
    slug: "api-development-integrations",
    title: "API Development & Integrations",
    navTitle: "APIs & Integrations",
    short: "Robust APIs and integrations that connect your systems, partners and data.",
    icon: Cable,
    category: "build",
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    navTitle: "Cloud Solutions",
    short: "Cloud architecture, migration and DevOps for reliable, cost-aware infrastructure.",
    icon: Cloud,
    category: "build",
  },
  {
    slug: "website-development",
    title: "Website Development",
    navTitle: "Website Development",
    short: "High-performance business websites that load fast, rank well and convert.",
    icon: Globe,
    category: "growth",
  },
  {
    slug: "seo-digital-marketing",
    title: "SEO & Digital Marketing",
    navTitle: "SEO & Marketing",
    short: "Technical SEO, content and campaigns that bring qualified visitors to your product.",
    icon: TrendingUp,
    category: "growth",
  },
];

export function getServiceSummary(slug: string) {
  return serviceList.find((s) => s.slug === slug);
}
