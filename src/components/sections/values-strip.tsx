import { values } from "@/content/company";
import { Container } from "@/components/ui/primitives";

/** Value pillars. Qualitative by design: no unverified statistics. */
export function ValuesStrip() {
  return (
    <section aria-labelledby="values-title" className="pt-4 pb-6">
      <Container>
        <h2 id="values-title" className="sr-only">
          What you can expect from Devsoftic
        </h2>
        <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-5">
          {values.map(({ title, text, icon: Icon }) => (
            <li key={title} className="flex gap-4 lg:block">
              <Icon aria-hidden className="mt-0.5 size-6 shrink-0 text-brand-700" strokeWidth={1.75} />
              <div>
                <h3 className="font-bold text-ink lg:mt-4">{title}</h3>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
