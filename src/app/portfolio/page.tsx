import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { PortfolioShowcase } from "@/components/sections/portfolio-showcase";
import { IndustriesGrid } from "@/components/sections/industries-grid";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio: Software, App & AI Projects",
  description:
    "See the kinds of software, web, mobile app and AI projects Devsoftic Technology builds, and ask us for examples that match your industry and your goals.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Portfolio", path: "/portfolio" }]}
        title={projects.length > 0 ? "Work that speaks for itself" : "See work like the project you have in mind"}
        description={
          projects.length > 0
            ? "A look at the products we design, engineer and launch for our clients, and the technology behind them."
            : "Tell us what you are planning and we will walk you through relevant work, the decisions behind it and what we learned."
        }
      />
      <div className="-mt-16">
        <PortfolioShowcase />
      </div>
      <IndustriesGrid />
      <CtaBanner />
    </>
  );
}
