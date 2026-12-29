import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { getService, services } from "@/content/services";
import { serviceGuides } from "@/content/service-guides";
import { postsForService } from "@/content/blog";
import { getServiceSummary } from "@/content/service-list";
import { faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";
import { BlueprintGlow } from "@/components/ui/blueprint-glow";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { RichText } from "@/components/ui/rich-text";
import { Reveal } from "@/components/ui/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { TechGrid } from "@/components/sections/tech-grid";
import { FaqList } from "@/components/sections/faq-list";
import { BlogCard } from "@/components/sections/blog-card";
import { ServiceCard } from "@/components/sections/service-card";
import { CtaBanner } from "@/components/sections/cta-banner";

/** Unknown addresses return a real 404 instead of an empty page. */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ title: service.metaTitle, description: service.metaDescription, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const articles = postsForService(slug);

  const guide = serviceGuides[slug];
  const faqs = [...service.faqs, ...guide.faqs];
  const Icon = service.icon;
  const related = service.related.map(getServiceSummary).filter((s) => s !== undefined);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
        topic={service.metaTitle}
        title={service.headline}
        description={service.short}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/contact?service=${service.slug}`}>
            Discuss your project
          </ButtonLink>
          <ButtonLink href="#offerings" variant="secondary">
            What&apos;s included
          </ButtonLink>
        </div>
      </PageHero>

      {/* Overview */}
      <Section className="pt-4 sm:pt-6 lg:pt-8" labelledBy="overview-title">
        <Container className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal>
            <h2 id="overview-title" className="text-3xl font-bold text-ink sm:text-4xl">
              {service.title} with Devsoftic
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              {service.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <aside className="relative overflow-hidden rounded-3xl bg-navy-900 p-8 text-white">
              <BlueprintGlow />
              <div className="relative">
                <Icon aria-hidden className="draw-icon size-20 text-brand-400" strokeWidth={1} />
                <h2 className="mt-6 text-xl font-bold">Key benefits</h2>
                <ul className="mt-5 space-y-3.5">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex gap-3 text-slate-200">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-500/20 text-brand-300">
                        <Check aria-hidden className="size-3.5" />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 text-sm font-semibold text-brand-300">Ideal for</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {service.idealFor.map((x) => (
                    <li key={x} className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200 ring-1 ring-white/10">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </Reveal>
        </Container>
      </Section>

      {/* Offerings */}
      <Section id="offerings" labelledBy="offerings-title" className="scroll-mt-24 bg-surface-2">
        <Container>
          <SectionHeading
              id="offerings-title"
              title={`${service.title}: what's included`}
              description="Every engagement is tailored, but these are the capabilities clients most often rely on us for."
            />
          <Reveal>
            <ul className="mt-12 grid gap-x-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
              {service.offerings.map((o) => (
                <li key={o.title} className="border-t border-line-2 py-7">
                  <h3 className="text-xl font-bold text-ink">{o.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{o.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>

      {/* Process and cost */}
      <Section labelledBy="process-title" className="pb-4 sm:pb-6 lg:pb-8">
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal>
            <h2 id="process-title" className="text-3xl font-bold text-ink sm:text-4xl">
              How your project runs
            </h2>
            <ol className="mt-8 space-y-7">
              {guide.steps.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-navy-700 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-ink">{step.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl font-bold text-ink sm:text-4xl">What affects the cost</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted [&_a]:font-semibold [&_a]:text-brand-700 [&_a]:underline [&_a]:underline-offset-4">
              {guide.cost.map((text) => (
                <p key={text}>
                  <RichText text={text} />
                </p>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Technologies */}
      <TechGrid names={service.technologies} />

      {/* FAQ */}
      <Section labelledBy="faq-title">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
              id="faq-title"
              align="left"
              title="Frequently asked questions"
              description={
                <>
                  Have a question that isn&apos;t answered here?{" "}
                  <Link href="/contact" className="font-semibold text-brand-700 underline underline-offset-4">
                    Ask us directly
                  </Link>
                  .
                </>
              }
            />
          <Reveal delay={0.1}>
            <FaqList faqs={faqs} />
          </Reveal>
        </Container>
      </Section>

      {/* Related */}
      {related.length > 0 && (
        <Section labelledBy="related-title" className="pt-0 sm:pt-0 lg:pt-0">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <h2 id="related-title" className="text-2xl font-bold text-ink sm:text-3xl">
                Related services
              </h2>
              <Link href="/services" className="hidden items-center gap-1 text-sm font-semibold text-brand-700 sm:inline-flex">
                All services <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {related.map((s) => (
                <li key={s.slug}>
                  <ServiceCard service={s} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {articles.length > 0 && (
        <Section labelledBy="articles-title" className="pt-0 sm:pt-0 lg:pt-0">
          <Container>
            <h2 id="articles-title" className="text-2xl font-bold text-ink sm:text-3xl">
              Helpful articles
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {articles.map((post) => (
                <li key={post.slug}>
                  <BlogCard post={post} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <CtaBanner
        title="Ready to start your project?"
      />

      <JsonLd data={[serviceSchema(service), faqSchema(faqs)]} />
    </>
  );
}
