import type { CSSProperties } from "react";
import { Blocks } from "lucide-react";
import { technologies } from "@/content/technologies";
import { Container, Section } from "@/components/ui/primitives";
import { SequenceItem, SequenceList } from "@/components/ui/reveal";

/**
 * The order a product is built in. Pills follow it on every service page, so
 * related tools always sit together. Kinds not listed keep their place at the end.
 */
const sequence = [
  "Interface design", "Workshops", "Design system", "Design method", "Accessibility standard",
  "Language", "iOS language", "Android language",
  "UI library", "Web framework", "Styling", "Mobile framework", "Mobile toolkit", "App platform",
  "Online store", "Storefront", "Content management",
  "Server runtime", "API framework", "API style", "API language", "API standard", "Secure sign-in", "Live updates", "Background work",
  "Machine learning", "AI models", "AI framework", "AI answers from your data", "AI search", "Automation", "Messaging",
  "Database", "Cache", "Search", "App backend", "Payments",
  "Containers", "Orchestration", "Infrastructure", "Build and deploy", "Cloud", "Hosting", "Network and security",
  "Structured data", "Search insights", "SEO research", "Analytics", "Reporting", "Advertising",
];

function position(name: string) {
  const i = sequence.indexOf(technologies[name]?.kind ?? "");
  return i === -1 ? sequence.length : i;
}

/** Technologies for one service, together in a single card. */
export function TechGrid({ names }: { names: string[] }) {
  const ordered = [...names].sort((a, b) => position(a) - position(b));
  return (
    <Section labelledBy="tech-title" className="py-12 sm:py-16 lg:py-16">
      <Container>
        <div className="grid gap-6 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-line sm:p-8 lg:grid-cols-[13rem_1fr] lg:gap-12 lg:p-10">
          <h2 id="tech-title" className="text-2xl leading-tight font-bold text-ink">
            Technologies we use
          </h2>
          <SequenceList className="flex flex-wrap gap-2 sm:gap-2.5">
            {ordered.map((name) => {
              const tech = technologies[name];
              return (
                <SequenceItem key={name}>
                  <span
                    style={{ "--tech": tech?.color ?? "#0074ab" } as CSSProperties}
                    className="tech-pill inline-flex items-center gap-2 rounded-full bg-surface-2 py-1.5 pr-3.5 pl-2.5 text-sm font-medium text-ink-2 ring-1 ring-line sm:py-2 sm:pr-4 sm:pl-3"
                  >
                    <TechMark path={tech?.path} Icon={tech?.icon ?? Blocks} className="tech-mark size-4.5 shrink-0" />
                    {name}
                  </span>
                </SequenceItem>
              );
            })}
          </SequenceList>
        </div>
      </Container>
    </Section>
  );
}

function TechMark({ path, Icon, className }: { path?: string; Icon: typeof Blocks; className: string }) {
  if (!path) return <Icon aria-hidden strokeWidth={1.75} className={className} />;
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d={path} />
    </svg>
  );
}
