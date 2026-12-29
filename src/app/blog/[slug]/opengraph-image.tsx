import { getPost, posts } from "@/content/blog";
import { renderOgImage, ogSize } from "@/lib/og";

export const alt = "Devsoftic Technology blog article";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return renderOgImage({ kicker: `Blog · ${post?.category ?? "Insights"}`, title: post?.title ?? "Devsoftic Blog" });
}
