import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/primitives";
import { TitleWords } from "@/components/ui/split-text";

/** Consistent hero for inner pages, with breadcrumbs and the page's H1. */
export function PageHero({
  title,
  topic,
  description,
  breadcrumbs,
  children,
}: {
  title: string;
  /** Plain name of what the page offers, shown as the first line of the H1. */
  topic?: string;
  description?: ReactNode;
  breadcrumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid mask-fade-b" />
      <div aria-hidden className="pointer-events-none absolute -top-40 right-0 size-[34rem] rounded-full bg-brand-300/30 blur-3xl" />
      <Container className="relative">
        <div className="animate-fade-up">
          <Breadcrumbs items={breadcrumbs} />
        </div>
        <h1 className="mt-8 max-w-5xl text-[2.5rem] leading-[1.04] font-bold text-ink sm:text-6xl lg:text-[4.25rem]">
          {topic && (
            <span className="mb-4 block font-sans text-lg leading-snug font-semibold tracking-normal text-brand-700 sm:text-xl">
              {topic}
              <span className="sr-only">: </span>
            </span>
          )}
          <TitleWords text={title} delay={60} />
        </h1>
        {description && (
          <p
            className="mt-6 max-w-2xl text-lg leading-relaxed text-muted animate-fade-up sm:text-xl"
            style={{ animationDelay: "260ms" }}
          >
            {description}
          </p>
        )}
        {children && (
          <div className="mt-8 animate-fade-up" style={{ animationDelay: "360ms" }}>
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}
