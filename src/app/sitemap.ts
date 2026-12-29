import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { services } from "@/content/services";
import { posts } from "@/content/blog";
import { postImage } from "@/lib/article";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/services", priority: 0.9, freq: "monthly" },
    { path: "/about", priority: 0.7, freq: "monthly" },
    { path: "/industries", priority: 0.7, freq: "monthly" },
    { path: "/portfolio", priority: 0.6, freq: "monthly" },
    { path: "/blog", priority: 0.7, freq: "weekly" },
    { path: "/contact", priority: 0.8, freq: "yearly" },
    { path: "/privacy-policy", priority: 0.2, freq: "yearly" },
    { path: "/terms-and-conditions", priority: 0.2, freq: "yearly" },
  ];

  const latestPost = posts.reduce((max, p) => ((p.updatedAt ?? p.publishedAt) > max ? (p.updatedAt ?? p.publishedAt) : max), "");

  return [
    ...staticPages.map((p) => ({
      url: absoluteUrl(p.path),
      changeFrequency: p.freq,
      priority: p.priority,
      ...(p.path === "/blog" && latestPost ? { lastModified: latestPost } : {}),
    })),
    ...services.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.updatedAt ?? p.publishedAt,
      images: [absoluteUrl(postImage(p.slug))],
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
