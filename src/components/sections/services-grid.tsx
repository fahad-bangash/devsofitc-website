import { serviceList } from "@/content/service-list";
import { getService } from "@/content/services";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { ServicesExplorer } from "./services-explorer";

export function ServicesGrid() {
  // Offerings come from the full service content, which stays on the server.
  const included = Object.fromEntries(
    serviceList.map((s) => [s.slug, (getService(s.slug)?.offerings ?? []).map((o) => o.title)]),
  );
  return (
    <Section labelledBy="services-title">
      <Container>
        <SectionHeading
          id="services-title"
          title="End-to-end services to design, build and grow your product"
          description="From the first workshop to post-launch growth, one team covers strategy, design, engineering and marketing, so nothing gets lost between hand-offs."
        />
        <ServicesExplorer included={included} />
      </Container>
    </Section>
  );
}
