import Image from "next/image";
import { siteConfig } from "@/config/site";
import { BlueprintGlow } from "@/components/ui/blueprint-glow";
import { ButtonLink } from "@/components/ui/button";
import { Container, SectionHeading } from "@/components/ui/primitives";

export function CtaBanner({
  title = "Have an idea? Let's build something amazing together.",
  description = "Tell us about your goals. We'll come back with practical recommendations, a suggested approach and clear next steps, with no obligation.",
  buttonLabel = "Start your project",
}: {
  title?: string;
  description?: string;
  buttonLabel?: string;
}) {
  const { mark, markWidth, markHeight } = siteConfig.logo;
  return (
    <section aria-labelledby="cta-title" className="py-16 sm:py-20">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
          <BlueprintGlow />
          <Image
            src={mark}
            alt=""
            width={markWidth}
            height={markHeight}
            className="pointer-events-none absolute top-1/2 right-16 hidden h-[62%] w-auto -translate-y-1/2 lg:block"
          />
          <div className="relative lg:max-w-[70%]">
            <SectionHeading id="cta-title" tone="dark" title={title} description={description} />
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="light" size="lg">
                {buttonLabel}
              </ButtonLink>
              <ButtonLink href="/services" variant="outline-light" size="lg">
                Explore services
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
