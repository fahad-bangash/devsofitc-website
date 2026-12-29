import Image from "next/image";
import Link from "next/link";
import { formatDate, postImage, type PostSummary } from "@/lib/article";
import { cn } from "@/lib/utils";

type BlogCardProps = {
  post: PostSummary;
  headingLevel?: "h2" | "h3";
  /** Wide layout for the lead article. */
  featured?: boolean;
  /** Load the picture straight away; only for the first card on a page. */
  priority?: boolean;
};

export function BlogCard({ post, headingLevel: Heading = "h3", featured, priority }: BlogCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-line transition-shadow duration-500 ease-out-soft hover:shadow-lift",
        featured && "lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-center",
      )}
    >
      <div className="overflow-hidden">
        <Image
          src={postImage(post.slug)}
          alt={post.imageAlt}
          width={1600}
          height={900}
          sizes={featured ? "(min-width: 1024px) 680px, 100vw" : "(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
        />
      </div>
      <div className={cn("flex flex-1 flex-col p-6", featured && "lg:p-10")}>
        <p className="text-sm font-semibold text-brand-700">{post.category}</p>
        <Heading
          className={cn(
            "mt-2 leading-snug font-bold text-ink transition-colors group-hover:text-brand-800",
            featured ? "text-xl lg:text-2xl" : "text-lg",
          )}
        >
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </Heading>
        <p className={cn("mt-2.5 line-clamp-3 leading-relaxed text-muted", !featured && "text-[0.95rem]")}>{post.description}</p>
        <p className="mt-auto flex flex-wrap gap-x-4 pt-5 text-sm text-muted">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span>{post.readingMinutes} min read</span>
        </p>
      </div>
    </article>
  );
}
