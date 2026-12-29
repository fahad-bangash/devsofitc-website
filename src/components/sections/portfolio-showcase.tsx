import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

/**
 * Shows genuine projects from `content/projects.ts`. While none are published,
 * renders an honest "case studies on request" panel instead of invented work.
 */
export function PortfolioShowcase({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <Section labelledBy="portfolio-title">
      <Container>
        <SectionHeading
            id="portfolio-title"
            as={headingLevel}
            title={projects.length > 0 ? "Products we've designed and built" : "Case studies, on request"}
            description={
              projects.length > 0
                ? "A selection of projects delivered for our clients, with the technologies behind them."
                : "We're preparing public case studies. Until they're ready, we'll walk you through relevant projects and how we built them on a call."
            }
          />

        {projects.length > 0 ? (
          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
                      <Image
                        src={p.image}
                        alt={`${p.name} project screenshot`}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <p className="text-xs font-semibold text-brand-700">{p.industry}</p>
                      <h3 className="mt-2 text-xl font-bold text-ink">{p.name}</h3>
                      <p className="mt-3 flex-1 leading-relaxed text-muted">{p.summary}</p>
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                        {p.technologies.map((t) => (
                          <li key={t} className="rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-ink-2">
                            {t}
                          </li>
                        ))}
                      </ul>
                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900"
                        >
                          View Project <ArrowUpRight aria-hidden className="size-4" />
                          <span className="sr-only">: {p.name}</span>
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Request examples</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              See what we build
            </ButtonLink>
          </div>
        )}
      </Container>
    </Section>
  );
}
