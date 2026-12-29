import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts, relatedPosts } from "@/content/blog";
import { pageKeywords } from "@/content/keywords";
import { getServiceSummary } from "@/content/service-list";
import { formatDate, headingId, postImage, type Block } from "@/lib/article";
import { articleSchema, faqSchema, pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink, ConsultationLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Section } from "@/components/ui/primitives";
import { RichText } from "@/components/ui/rich-text";
import { BlogCard } from "@/components/sections/blog-card";
import { FaqList } from "@/components/sections/faq-list";

/** Unknown addresses return a real 404 instead of an empty page. */
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    // The headline alone: a brand suffix would push it past what search results show.
    title: post.metaTitle ?? post.title,
    absoluteTitle: true,
    description: post.description,
    path: `/blog/${slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
  });
}

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case "h2":
    case "h3": {
      const Tag = block.type;
      return (
        <Tag key={i} id={headingId(block.text)} className="scroll-mt-28">
          {block.text}
        </Tag>
      );
    }
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List key={i}>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <div key={i} className="table-wrap" tabIndex={0} role="region" aria-label={`Table: ${block.head.filter(Boolean).join(", ")}`}>
          <table>
            <thead>
              <tr>
                {block.head.map((cell, c) => (cell ? <th key={c} scope="col">{cell}</th> : <td key={c} />))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row"><RichText text={cell} /></th>
                    ) : (
                      <td key={c}><RichText text={cell} /></td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return (
        <p key={i}>
          <RichText text={block.text} />
        </p>
      );
  }
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const tags = pageKeywords[`/blog/${slug}`];
  const services = post.relatedServices.map(getServiceSummary).filter((s) => s !== undefined);
  const headings = post.body.flatMap((b) => (b.type === "h2" ? [b.text] : []));
  if (post.faqs.length) headings.push("Frequently asked questions");
  const toc = (
    <ol className="space-y-2.5 text-[0.95rem] leading-snug">
      {headings.map((h) => (
        <li key={h}>
          <a href={`#${headingId(h)}`} className="text-muted transition-colors hover:text-brand-700">
            {h}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <article className="pt-32 sm:pt-36">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Blog", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]}
          />
          <header className="mt-8 max-w-4xl">
            <p className="font-semibold text-brand-700">{post.category}</p>
            <h1 className="mt-3 text-3xl leading-tight font-bold text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">{post.title}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{post.description}</p>
            <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
              <Link href="/about" className="font-semibold text-ink hover:text-brand-700">
                {post.author}
              </Link>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <span>{post.readingMinutes} min read</span>
            </p>
          </header>

          <Image
            src={postImage(post.slug)}
            alt={post.imageAlt}
            width={1600}
            height={900}
            sizes="(min-width: 1280px) 1216px, 100vw"
            loading="eager"
            fetchPriority="high"
            className="mt-10 aspect-[16/9] w-full rounded-3xl object-cover lg:aspect-[2/1]"
          />

          <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[15rem_minmax(0,46rem)] lg:gap-20">
            <nav aria-label="In this article">
              <details className="rounded-2xl bg-white p-5 ring-1 ring-line-2 lg:hidden">
                <summary className="cursor-pointer font-bold text-ink">In this article</summary>
                <div className="mt-4">{toc}</div>
              </details>
              <div className="sticky top-28 hidden lg:block">
                <p className="mb-4 font-bold text-ink">In this article</p>
                {toc}
              </div>
            </nav>

            <div>
              {post.takeaways.length > 0 && (
                <section aria-labelledby="takeaways" className="mb-10 rounded-2xl bg-white p-6 ring-1 ring-line-2 sm:p-8">
                  <h2 id="takeaways" className="text-lg font-bold text-ink">
                    Key takeaways
                  </h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink-2 marker:text-brand-600">
                    {post.takeaways.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="prose-content">{post.body.map(renderBlock)}</div>

              {post.faqs.length > 0 && (
                <section aria-labelledby="frequently-asked-questions" className="mt-14">
                  <h2 id="frequently-asked-questions" className="mb-5 scroll-mt-28 text-[1.6rem] font-bold text-ink">
                    Frequently asked questions
                  </h2>
                  <FaqList faqs={post.faqs} />
                </section>
              )}

              {tags && (
                <div className="mt-10 flex flex-wrap items-center gap-2 text-sm">
                  <h2 className="mr-1 font-bold text-ink">Topics</h2>
                  <ul className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-white px-3 py-1 text-ink-2 ring-1 ring-line-2">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <aside aria-labelledby="article-help" className="mt-14 rounded-2xl bg-navy-900 p-7 text-white sm:p-9">
                <h2 id="article-help" className="text-xl font-bold">
                  Planning a project like this?
                </h2>
                <p className="mt-2 leading-relaxed text-slate-300">
                  Tell us your goals and we&apos;ll suggest an approach and clear next steps.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ConsultationLink variant="light" />
                  <ButtonLink href="/contact" variant="outline-light">
                    Contact us
                  </ButtonLink>
                </div>
                {services.length > 0 && (
                  <p className="mt-6 border-t border-white/15 pt-5 text-slate-300">
                    Related services:{" "}
                    {services.map((s, i) => (
                      <span key={s.slug}>
                        {i > 0 && ", "}
                        <Link href={`/services/${s.slug}`} className="font-semibold text-white underline underline-offset-4 hover:text-brand-200">
                          {s.title}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
              </aside>
            </div>
          </div>
        </Container>
      </article>

      <Section labelledBy="more-posts">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <h2 id="more-posts" className="text-2xl font-bold text-ink">
              Related articles
            </h2>
            <Link href="/blog" className="font-semibold whitespace-nowrap text-brand-700 hover:text-brand-900">
              View all
            </Link>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {relatedPosts(post).map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <JsonLd data={[articleSchema(post), ...(post.faqs.length ? [faqSchema(post.faqs)] : [])]} />
    </>
  );
}
