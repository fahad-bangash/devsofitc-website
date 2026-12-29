import type { Metadata } from "next";
import { blogCategories, postSummaries } from "@/content/blog";
import { blogSchema, pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/ui/json-ld";
import { Container } from "@/components/ui/primitives";
import { BlogExplorer } from "@/components/sections/blog-explorer";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = pageMetadata({
  title: "Blog: Software, App, AI and SEO Guides",
  description:
    "Clear guides on software cost, app development, AI automation, e-commerce, cloud, security and SEO, written for business owners by the Devsoftic team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <section className="pt-32 pb-20 sm:pt-36 lg:pb-24">
        <Container>
          <Breadcrumbs items={[{ name: "Blog", path: "/blog" }]} />
          <h1 className="mt-8 text-3xl leading-tight font-bold text-ink sm:text-4xl">Guides to planning and building software</h1>
          <p className="mt-4 mb-10 max-w-2xl text-lg leading-relaxed text-muted">
            Straight answers about cost, apps, AI, online stores, cloud and search, written for people who run a business.
          </p>
          <BlogExplorer posts={postSummaries} categories={blogCategories} />
        </Container>
      </section>
      <CtaBanner />
      <JsonLd data={blogSchema(postSummaries)} />
    </>
  );
}
