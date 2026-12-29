import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { IndustryPanels } from "./industry-panels";

export function IndustriesGrid() {
  return (
    <Section labelledBy="industries-title" className="bg-surface-2">
      <Container>
        <SectionHeading
          id="industries-title"
          title="Solutions shaped by how your industry works"
          description="Every sector has its own users, regulations and workflows. We bring that context into the products we build."
        />
        <IndustryPanels />
      </Container>
    </Section>
  );
}
