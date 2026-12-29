import { processSteps } from "@/content/company";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { ProcessStory } from "./process-story";

/** `compact` drops the scroll story on pages where process is a supporting point. */
export function Process({ compact = false }: { compact?: boolean }) {
  return (
    <Section labelledBy="process-title">
      <Container>
        <SectionHeading
          id="process-title"
          title="A clear, collaborative development process"
          description="Six well-defined stages keep projects predictable. You see working software early, give feedback often and always know what comes next."
        />
        {compact ? (
          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {processSteps.map(({ title, text }, i) => (
              <li key={title} className="border-t-2 border-brand-600 pt-5">
                <h3 className="text-xl font-bold text-ink">
                  <span className="mr-2 text-brand-700">{i + 1}.</span>
                  {title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        ) : (
          <ProcessStory />
        )}
      </Container>
    </Section>
  );
}
