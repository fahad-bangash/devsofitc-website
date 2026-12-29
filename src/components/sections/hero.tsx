import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { HeroVisual } from "@/components/visuals/hero-visual";

const highlights = ["Custom software", "Web & mobile apps", "AI & automation", "SaaS platforms"];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-20 sm:pt-36 lg:pt-44 lg:pb-28">
      {/* Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid mask-radial opacity-70" />
      <div aria-hidden className="pointer-events-none absolute -top-48 -right-40 size-[40rem] rounded-full bg-brand-300/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 size-[32rem] rounded-full bg-navy-600/10 blur-3xl" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.08fr_1fr] lg:gap-10">
        <div>
          <div className="animate-fade-up">
            <Eyebrow>Software development & IT solutions</Eyebrow>
          </div>
          <h1
            id="hero-title"
            className="mt-6 text-[2.6rem] leading-[1.06] font-extrabold text-ink animate-rise sm:text-6xl lg:text-[4.1rem]"
            style={{ animationDelay: "80ms" }}
          >
            Building digital solutions that drive your{" "}
            <span className="text-brand-gradient">business forward.</span>
          </h1>
          <p
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted animate-fade-up sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            Devsoftic Technology is an AI development and custom software company. We turn your ideas into web and
            mobile apps, SaaS platforms and intelligent automation.
          </p>
          <div className="mt-9 flex flex-col gap-3 animate-fade-up sm:flex-row" style={{ animationDelay: "240ms" }}>
            <ButtonLink href="/contact" size="lg" arrow>
              Let&apos;s Discuss Your Project
            </ButtonLink>
            <ButtonLink href="/services" size="lg" variant="secondary">
              Explore Our Services
            </ButtonLink>
          </div>
          <ul
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-ink-2 animate-fade-up"
            style={{ animationDelay: "320ms" }}
          >
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <span aria-hidden className="size-1.5 rotate-45 bg-brand-500" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}
