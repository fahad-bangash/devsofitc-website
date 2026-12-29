import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/hero";
import { ValuesStrip } from "@/components/sections/values-strip";
import { ServicesGrid } from "@/components/sections/services-grid";
import { WhyChoose } from "@/components/sections/why-choose";
import { Process } from "@/components/sections/process";
import { IndustriesGrid } from "@/components/sections/industries-grid";
import { PortfolioShowcase } from "@/components/sections/portfolio-showcase";
import { CtaBanner } from "@/components/sections/cta-banner";
import { BlogPreview } from "@/components/sections/blog-preview";

export const metadata: Metadata = pageMetadata({
  title: siteConfig.seoTitle,
  absoluteTitle: true,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValuesStrip />
      <ServicesGrid />
      <WhyChoose />
      <Process />
      <IndustriesGrid />
      <PortfolioShowcase />
      <CtaBanner />
      <BlogPreview />
    </>
  );
}
