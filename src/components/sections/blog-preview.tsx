import { sortedPosts } from "@/content/blog";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { BlogCard } from "./blog-card";

export function BlogPreview() {
  const latest = sortedPosts.slice(0, 3);
  return (
    <Section labelledBy="blog-title">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
              id="blog-title"
              align="left"
              title="Latest from our blog"
              description="Practical guides on software, AI, SaaS and growth from the Devsoftic team."
            />
          <ButtonLink href="/blog" variant="secondary" className="shrink-0">
            View all articles
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((post, i) => (
            <li key={post.slug}>
              <Reveal delay={i * 0.08} className="h-full">
                <BlogCard post={post} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
