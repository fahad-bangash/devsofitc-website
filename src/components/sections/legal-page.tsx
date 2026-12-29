import type { ReactNode } from "react";
import { Container, Section } from "@/components/ui/primitives";
import { PageHero } from "./page-hero";

export function LegalPage({
  title,
  path,
  updated,
  intro,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero breadcrumbs={[{ name: title, path }]} title={title} description={intro}>
        <p className="text-sm text-muted">Last updated: {updated}</p>
      </PageHero>
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <Container className="max-w-3xl">
          <div className="prose-content rounded-3xl bg-white p-7 shadow-soft ring-1 ring-line sm:p-12">{children}</div>
        </Container>
      </Section>
    </>
  );
}
