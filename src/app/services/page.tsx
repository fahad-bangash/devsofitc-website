import type { Metadata } from "next";
import { serviceList } from "@/content/service-list";
import { JsonLd } from "@/components/ui/json-ld";
import { pageMetadata, serviceListSchema } from "@/lib/seo";
import { ConsultationLink } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { Process } from "@/components/sections/process";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = pageMetadata({
  title: "AI, Software, Web & App Development Services",
  description:
    "Explore our services: AI development, custom software, web and mobile apps, SaaS, e-commerce, UI/UX design, API integration, cloud and SEO. Free consultation.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Services", path: "/services" }]}
        title="AI and software development services for every stage of growth"
        description="Whether you're validating a new idea, modernizing legacy systems or scaling a SaaS platform, our team brings the strategy, design and engineering to get it done."
      >
        <ConsultationLink>Get a free consultation</ConsultationLink>
      </PageHero>
      <div className="-mt-16">
        <ServicesGrid />
      </div>
      <Process compact />
      <CtaBanner />
      <JsonLd data={serviceListSchema(serviceList)} />
    </>
  );
}
