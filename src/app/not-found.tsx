import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pt-40 pb-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid mask-radial opacity-70" />
      <Container className="relative text-center">
        <p className="font-display text-8xl font-extrabold text-brand-gradient sm:text-9xl">404</p>
        <h1 className="mt-6 text-3xl font-bold text-ink sm:text-4xl">This page doesn&apos;t exist</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted">
          The page you&apos;re looking for may have moved or never existed. Let&apos;s get you back on track.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">
            Back to home
          </ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            Explore services
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
