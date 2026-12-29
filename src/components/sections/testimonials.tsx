import { Quote } from "lucide-react";
import { placeholderTestimonials, testimonials } from "@/content/testimonials";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

/**
 * Genuine testimonials only. With none published, the section is hidden in
 * production and shows clearly labelled placeholders during development.
 */
export function Testimonials() {
  const isDev = process.env.NODE_ENV !== "production";
  const items = testimonials.length > 0 ? testimonials : isDev ? placeholderTestimonials : [];
  if (items.length === 0) return null;

  return (
    <Section labelledBy="testimonials-title">
      <Container>
        <SectionHeading
            id="testimonials-title"
            title="What our clients say about us"
          />
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((t, i) => (
            <li key={i}>
              <Reveal delay={i * 0.08} className="h-full">
                <figure
                  className={`relative flex h-full flex-col rounded-2xl bg-white p-7 shadow-soft ring-1 ${
                    t.isPlaceholder ? "ring-amber-300 ring-dashed" : "ring-line"
                  }`}
                >
                  {t.isPlaceholder && (
                    <span className="absolute -top-3 left-6 rounded-full bg-amber-100 px-2.5 py-0.5 text-[0.7rem] font-bold text-amber-800">
                      Placeholder · dev only
                    </span>
                  )}
                  <Quote aria-hidden className="size-8 text-brand-300" />
                  <blockquote className="mt-4 flex-1 leading-relaxed text-ink-2">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 border-t border-line pt-5">
                    <span className="block font-semibold text-ink">{t.name}</span>
                    <span className="block text-sm text-muted">
                      {t.role}
                      {t.company ? `, ${t.company}` : ""}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
