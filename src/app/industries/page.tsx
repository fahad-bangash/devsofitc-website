import type { Metadata } from "next";
import { Check } from "lucide-react";
import { industries } from "@/content/company";
import { pageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = pageMetadata({
  title: "Software Solutions by Industry",
  description:
    "Custom software and AI solutions for healthcare, real estate, e-commerce, education, finance, logistics, hospitality and SaaS startups. See what we can build.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Industries", path: "/industries" }]}
        title="Software solutions for the industries that move the world"
        description="We combine solid engineering with an understanding of each sector's users, workflows and constraints, so the software we build fits from day one."
      />

      <Section className="pt-0 sm:pt-4 lg:pt-4">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2">
            {industries.map(({ slug, title, text, icon: Icon, solutions }, i) => (
              <li key={slug} id={slug} className="scroll-mt-28">
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <article className="h-full rounded-3xl bg-white p-8 ring-1 ring-line-2 sm:p-10">
                    <div className="relative flex items-center gap-4">
                      <Icon aria-hidden className="size-9 text-brand-700" strokeWidth={1.5} />
                      <h2 className="text-2xl font-bold text-ink">{title}</h2>
                    </div>
                    <p className="relative mt-5 text-lg leading-relaxed text-muted">{text}</p>
                    <h3 className="relative mt-7 text-sm font-semibold text-brand-700">
                      Solutions we build
                    </h3>
                    <ul className="relative mt-4 grid gap-3 sm:grid-cols-2">
                      {solutions.map((s) => (
                        <li key={s} className="flex gap-2.5 text-ink-2">
                          <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand-600" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-14 text-center">
            <p className="text-lg text-muted">Don&apos;t see your industry? We adapt our process to new domains.</p>
            <ButtonLink href="/contact" className="mt-5">
              Talk to our team
            </ButtonLink>
          </div>
        </Container>
      </Section>
      <CtaBanner />
    </>
  );
}
