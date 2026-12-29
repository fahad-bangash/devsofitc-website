"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import type { PostSummary } from "@/lib/article";
import { cn } from "@/lib/utils";
import { BlogCard } from "./blog-card";

/** Blog index with topic filter and search. Every article is in the first HTML, so all links can be crawled. */
export function BlogExplorer({ posts, categories }: { posts: PostSummary[]; categories: string[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = posts.filter((p) => {
    const text = `${p.title} ${p.description} ${p.category}`.toLowerCase();
    return (category === "All" || p.category === category) && words.every((w) => text.includes(w));
  });
  const filtered = category !== "All" || words.length > 0;

  return (
    <>
      <div className="flex flex-col gap-5 border-b border-line-2 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                category === c ? "bg-navy-700 text-white" : "bg-white text-ink-2 ring-1 ring-line-2 hover:text-brand-700 hover:ring-brand-300",
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="relative block w-full lg:w-72">
          <span className="sr-only">Search articles</span>
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-dim" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles"
            className="w-full rounded-full bg-white py-2.5 pr-4 pl-11 text-ink ring-1 ring-line-2 placeholder:text-dim focus:ring-2 focus:ring-brand-600 focus:outline-none"
          />
        </label>
      </div>

      <p role="status" className={filtered ? "mt-6 text-sm text-muted" : "sr-only"}>
        {shown.length === 1 ? "1 article" : `${shown.length} articles`}
      </p>

      {shown.length > 0 ? (
        <ul className={cn("grid gap-6 md:grid-cols-2 lg:grid-cols-3", filtered ? "mt-4" : "mt-10")}>
          {shown.map((post, i) => (
            <li key={post.slug} className={!filtered && i === 0 ? "md:col-span-2 lg:col-span-3" : undefined}>
              <BlogCard post={post} headingLevel="h2" featured={!filtered && i === 0} priority={i < 1} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-20 text-center">
          <p className="text-lg font-semibold text-ink">No articles match your search</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-3 font-semibold text-brand-700 underline underline-offset-4"
          >
            Show all articles
          </button>
        </div>
      )}
    </>
  );
}
