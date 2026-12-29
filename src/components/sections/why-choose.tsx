import { reasons } from "@/content/company";
import { BlueprintGlow } from "@/components/ui/blueprint-glow";
import { ButtonLink, ConsultationLink } from "@/components/ui/button";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24 lg:py-32">
      <BlueprintGlow />
      <Container className="relative">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading
            id="why-title"
            tone="dark"
            title="A technology partner that cares about outcomes"
          />
          <p className="text-lg leading-relaxed text-slate-300">
            We combine engineering discipline with genuine curiosity about your business. The result is software that
            works on day one and keeps delivering value as you grow.
          </p>
        </div>

        <Reveal>
          <ul className="mt-12 grid gap-x-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {reasons.map(({ title, text, icon: Icon }) => (
              <li key={title} className="border-t border-white/20 py-7 lg:pb-10">
                <Icon aria-hidden className="size-7 text-brand-400" strokeWidth={1.5} />
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-300">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-6 flex flex-wrap gap-3">
          <ConsultationLink variant="light">Book a free consultation</ConsultationLink>
          <ButtonLink href="/about" variant="outline-light">
            About us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
