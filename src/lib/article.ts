/**
 * Blog articles are written as light Markdown and turned into blocks here.
 *
 * Supported: "## " and "### " headings, "- " and "1. " lists, "| a | b |"
 * tables, and **bold** and [links](/path) inside text.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type Faq = { question: string; answer: string };

export type Article = {
  slug: string;
  title: string;
  /** Shorter title for search results, when the headline is long. */
  metaTitle?: string;
  description: string;
  category: string;
  imageAlt: string;
  relatedServices: string[];
  takeaways: string[];
  content: string;
  faqs: Faq[];
};

const cells = (line: string) =>
  line
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

export function parseArticle(content: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of content.trim().split(/\n{2,}/)) {
    let lines = chunk.split("\n").map((l) => l.trim());
    // A heading may sit directly above its first paragraph, list or table.
    while (lines[0]?.startsWith("#")) {
      const [mark, ...words] = lines[0].split(" ");
      blocks.push({ type: mark === "###" ? "h3" : "h2", text: words.join(" ") });
      lines = lines.slice(1);
    }
    if (lines.length === 0) continue;
    if (lines[0].startsWith("|")) {
      const [head, , ...rows] = lines;
      blocks.push({ type: "table", head: cells(head), rows: rows.map(cells) });
      continue;
    }
    // Split a run of text followed by a list into separate blocks.
    let text: string[] = [];
    const flush = () => {
      if (text.length) blocks.push({ type: "p", text: text.join(" ") });
      text = [];
    };
    for (const line of lines) {
      const kind = line.startsWith("- ") ? "ul" : /^\d+\. /.test(line) ? "ol" : null;
      if (!kind) {
        text.push(line);
        continue;
      }
      flush();
      const item = line.replace(/^(- |\d+\. )/, "");
      const last = blocks.at(-1);
      if (last?.type === kind && line !== lines[0]) last.items.push(item);
      else blocks.push({ type: kind, items: [item] });
    }
    flush();
  }
  return blocks;
}

export function countWords(blocks: Block[]) {
  return blocks
    .flatMap((b) => (b.type === "table" ? [...b.head, ...b.rows.flat()] : "items" in b ? b.items : [b.text]))
    .join(" ")
    .split(/\s+/).length;
}

/** Stable id for a heading, used by the table of contents. */
export function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** What cards and lists need to know about an article, without its full text. */
export type PostSummary = {
  slug: string;
  title: string;
  description: string;
  category: string;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  imageAlt: string;
};

export const postImage = (slug: string) => `/blog/${slug}.webp`;

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}
