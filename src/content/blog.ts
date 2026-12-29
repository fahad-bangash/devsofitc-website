import { countWords, parseArticle, type Block, type Faq, type PostSummary } from "@/lib/article";
import { planningArticles } from "./articles/planning";
import { productArticles } from "./articles/products";
import { technologyArticles } from "./articles/technology";

export type Post = PostSummary & {
  /** Shorter title for search results, when the headline is long. */
  metaTitle?: string;
  author: string;
  relatedServices: string[];
  takeaways: string[];
  faqs: Faq[];
  body: Block[];
};

const AUTHOR = "Devsoftic Team";

/** Articles from ./articles, taking one topic group at a time so the blog opens with a mix. */
const articles: Post[] = planningArticles
  .flatMap((article, i) => [article, productArticles[i], technologyArticles[i]])
  .map(({ content, ...article }) => {
    const body = parseArticle(content);
    return {
      ...article,
      author: AUTHOR,
      publishedAt: "2026-12-30",
      readingMinutes: Math.max(1, Math.round(countWords(body) / 200)),
      body,
    };
  });

const earlierPosts: Omit<Post, "takeaways" | "faqs">[] = [
  {
    slug: "how-to-choose-a-software-development-company",
    imageAlt: "Illustration comparing three software companies with one selected",
    title: "How to Choose the Right Software Development Company for Your Project",
    metaTitle: "How to Choose a Software Development Company",
    description:
      "A practical checklist for evaluating software development partners: technical depth, process, communication, ownership and the questions to ask before you sign.",
    category: "Guides",
    publishedAt: "2026-12-08",
    author: AUTHOR,
    readingMinutes: 7,
    relatedServices: ["custom-software-development", "web-application-development"],
    body: [
      { type: "p", text: "Choosing a software development company is one of the most important decisions you will make for your product. The right partner accelerates your roadmap and helps you avoid costly mistakes. The wrong one can leave you with missed deadlines, fragile code and a product that is hard to change. Here is a practical framework for making the decision with confidence." },
      { type: "h2", text: "1. Start with your own clarity" },
      { type: "p", text: "Before you evaluate anyone else, write down what you are trying to achieve. You do not need a full specification, but you should be able to describe the problem, the people who will use the software, and what a successful first release looks like. This makes conversations with potential partners far more productive and makes proposals easier to compare." },
      { type: "ul", items: ["What business problem are we solving?", "Who are the primary users, and what do they need to do?", "What does success look like in six and twelve months?", "What is our budget range and timeline?"] },
      { type: "h2", text: "2. Look for relevant technical depth" },
      { type: "p", text: "A strong partner should be comfortable discussing architecture, security, scalability and trade-offs, not just features. Ask how they would approach your project at a high level. Good teams ask questions back; they want to understand the constraints before recommending a stack." },
      { type: "p", text: "Be cautious of anyone who recommends a technology before understanding your requirements. The best stack is the one that fits your product, your budget and the team that will maintain it." },
      { type: "h2", text: "3. Understand their process" },
      { type: "p", text: "How a team works matters as much as what it knows. Ask them to walk you through a typical project: discovery, design, development, testing and launch. Look for short iterations, regular demos and a clear way to change priorities as you learn." },
      { type: "ul", items: ["How often will we see working software?", "How are requirements and changes managed?", "What does your testing and code review process look like?", "How do you handle deployment and release?"] },
      { type: "h2", text: "4. Evaluate communication early" },
      { type: "p", text: "Communication is where many projects succeed or fail. Pay attention to how quickly and clearly a company responds during the sales process. Do they explain technical concepts in plain language? Do they set realistic expectations rather than promising everything? The sales conversation is usually the best communication you will get, so make sure it is good." },
      { type: "h2", text: "5. Clarify ownership and handover" },
      { type: "p", text: "Make sure the contract states that you own the source code and related assets once the work is paid for. Ask about documentation, access to repositories and cloud accounts, and how a handover would work if you ever decided to bring development in-house." },
      { type: "h2", text: "6. Think beyond launch" },
      { type: "p", text: "Software is never really finished. Operating systems update, security patches are released, and your users will ask for improvements. Ask what support and maintenance look like after launch, and how the team prioritizes fixes and new features." },
      { type: "h2", text: "7. Compare value, not just price" },
      { type: "p", text: "The cheapest proposal is rarely the least expensive outcome. Compare what is included: discovery, design, testing, project management, documentation and post-launch support. A slightly higher upfront cost that delivers maintainable, well-tested software usually costs far less over the life of the product." },
      { type: "h2", text: "Final thoughts" },
      { type: "p", text: "The best software partners act like an extension of your team: they challenge assumptions, communicate openly and care about your outcomes. Take the time to ask the right questions and you will find a partner who helps your product, and your business, grow." },
    ],
  },
  {
    slug: "ai-chatbots-for-business-practical-guide",
    imageAlt: "Illustration of an AI chatbot answering a customer on a phone",
    title: "AI Chatbots for Business: A Practical Guide to Getting Real Value",
    description:
      "Where AI chatbots genuinely help businesses, how retrieval-grounded assistants reduce wrong answers, and a step-by-step plan for launching your first assistant.",
    category: "AI & Automation",
    publishedAt: "2026-11-24",
    author: AUTHOR,
    readingMinutes: 6,
    relatedServices: ["ai-chatbots-automation", "ai-machine-learning"],
    body: [
      { type: "p", text: "AI chatbots have moved from novelty to genuinely useful business tools. Modern assistants can understand natural language, answer questions from your own documentation and complete tasks in connected systems. But the gap between a demo and a reliable production assistant is real. This guide covers where chatbots add value and how to launch one responsibly." },
      { type: "h2", text: "Where chatbots create real value" },
      { type: "ul", items: ["Customer support: answering common questions instantly, at any hour.", "Lead qualification: asking the right questions and routing qualified prospects to sales.", "Internal knowledge: helping staff find policies, procedures and product information.", "Booking and ordering: guiding users through simple transactions in conversation."] },
      { type: "p", text: "The common thread is repetition. If your team answers the same questions or performs the same steps many times a day, an assistant can usually help." },
      { type: "h2", text: "Grounding: the key to trustworthy answers" },
      { type: "p", text: "Large language models are powerful but can produce confident-sounding mistakes when they lack information. The most effective business assistants use retrieval-augmented generation (RAG): before answering, the system searches your approved content and gives the model only the relevant passages. This keeps answers accurate, current and specific to your business." },
      { type: "h2", text: "Design for hand-offs" },
      { type: "p", text: "A good assistant knows its limits. Define which topics it should handle, which it should escalate, and how a conversation passes smoothly to a human with full context. Customers are far more forgiving of a fast, polite hand-off than of a bot that guesses." },
      { type: "h2", text: "A step-by-step launch plan" },
      { type: "ul", items: ["Pick one high-volume, well-documented use case to start.", "Collect and clean the content the assistant should rely on.", "Define tone, boundaries and escalation rules.", "Test with real questions from past conversations.", "Launch to a subset of users and review transcripts weekly.", "Expand to new topics and channels once quality is proven."] },
      { type: "h2", text: "Measure what matters" },
      { type: "p", text: "Track resolution rate, escalation rate, response time and customer satisfaction. Review conversations regularly to find gaps in your content. These insights often improve your documentation and products, not just the chatbot." },
      { type: "h2", text: "Final thoughts" },
      { type: "p", text: "AI chatbots work best when they are focused, grounded in your content and designed to collaborate with your team. Start small, measure carefully and expand based on evidence, and an assistant can become one of your most valuable digital team members." },
    ],
  },
  {
    slug: "saas-mvp-development-roadmap",
    imageAlt: "Illustration of steps rising from idea to MVP, customers and growth",
    title: "From Idea to SaaS MVP: A Roadmap for Founders",
    description:
      "How to scope, design and build a SaaS minimum viable product that early customers will pay for, including the technical foundations you should not skip.",
    category: "Guides",
    publishedAt: "2026-11-10",
    author: AUTHOR,
    readingMinutes: 8,
    relatedServices: ["saas-development", "ui-ux-design"],
    body: [
      { type: "p", text: "Every successful SaaS product started as a focused first version that solved one problem well. The goal of an MVP is not to build less for its own sake. It is to learn as quickly as possible whether customers value your solution enough to pay for it. Here is a roadmap we recommend to SaaS startup founders." },
      { type: "h2", text: "Validate the problem first" },
      { type: "p", text: "Talk to potential customers before writing code. Understand how they solve the problem today, what it costs them, and what would make them switch. If you can, collect commitments such as pre-orders or letters of intent. Evidence of demand is the strongest foundation for your MVP." },
      { type: "h2", text: "Define the smallest valuable product" },
      { type: "p", text: "List every feature you imagine, then ask of each one: would a customer pay without this? Keep only the features that deliver the core value. Everything else goes into a backlog for later. A tightly scoped MVP launches sooner and gives you cleaner feedback." },
      { type: "h2", text: "Foundations you should not skip" },
      { type: "p", text: "Some technical decisions are expensive to change later. Even in an MVP, invest in:" },
      { type: "ul", items: ["Secure authentication and sensible account roles.", "A multi-tenant data model that isolates customer data.", "Subscription billing that supports trials and plan changes.", "Basic product analytics to understand activation and retention.", "Automated deployments and error monitoring."] },
      { type: "h2", text: "Design for activation" },
      { type: "p", text: "Your onboarding is part of your product. Map the steps a new user takes to reach their first moment of value, then remove friction from each one. Sample data, guided setup and helpful empty states make a remarkable difference to conversion from trial to paid." },
      { type: "h2", text: "Build in short iterations" },
      { type: "p", text: "Work in one- or two-week cycles, with a working demo at the end of each. This keeps the project transparent and lets you adjust priorities as you learn from early users." },
      { type: "h2", text: "Launch, learn, iterate" },
      { type: "p", text: "Release to a small group of early customers first. Watch how they use the product, talk to them often, and let real behaviour guide the roadmap. The MVP is the beginning of the journey, not the end." },
      { type: "h2", text: "Final thoughts" },
      { type: "p", text: "A well-built SaaS MVP balances speed with solid foundations. Validate early, scope ruthlessly, and invest in the few technical decisions that are hard to undo, and you will be ready to grow when customers arrive." },
    ],
  },
  {
    slug: "technical-seo-checklist-for-business-websites",
    imageAlt: "Illustration of search results beside a completed checklist",
    title: "Technical SEO Checklist for Modern Business Websites",
    description:
      "A practical technical SEO checklist for business websites: crawling, speed, page structure, metadata and structured data, with clear actions for each.",
    category: "SEO",
    publishedAt: "2026-10-27",
    author: AUTHOR,
    readingMinutes: 6,
    relatedServices: ["seo-digital-marketing", "website-development"],
    body: [
      { type: "p", text: "Great content cannot rank if search engines struggle to crawl, understand or render your website. Technical SEO is the foundation that lets your content compete. Use this checklist to review your site or brief your development team." },
      { type: "h2", text: "Crawling and indexing" },
      { type: "ul", items: ["Publish an up-to-date XML sitemap and submit it in Google Search Console.", "Use robots.txt to block only what should never be crawled.", "Make sure important pages return a 200 status and are not accidentally set to noindex.", "Set canonical URLs to avoid duplicate-content confusion."] },
      { type: "h2", text: "Performance and Core Web Vitals" },
      { type: "p", text: "Page experience matters to users and search engines. Focus on Largest Contentful Paint (loading), Interaction to Next Paint (responsiveness) and Cumulative Layout Shift (visual stability)." },
      { type: "ul", items: ["Serve modern, correctly sized images with lazy loading below the fold.", "Self-host and preload key fonts to avoid layout shifts.", "Minimize client-side JavaScript; render content on the server where possible.", "Use a CDN and caching for static assets."] },
      { type: "h2", text: "Structure and semantics" },
      { type: "ul", items: ["Use one clear H1 per page, followed by a logical H2 and H3 hierarchy.", "Use semantic HTML elements such as header, nav, main, article and footer.", "Write descriptive alt text for meaningful images.", "Build internal links between related pages with descriptive anchor text.", "Keep URLs short, readable and consistent."] },
      { type: "h2", text: "Metadata and social sharing" },
      { type: "p", text: "Every important page should have a unique title and meta description that reflect its search intent. Add Open Graph and Twitter card metadata so links look professional when shared." },
      { type: "h2", text: "Structured data" },
      { type: "p", text: "JSON-LD structured data helps search engines understand your organization, services, articles and breadcrumbs. Only mark up information that is visible and accurate. Never add reviews, ratings or details that are not genuine." },
      { type: "h2", text: "Monitor continuously" },
      { type: "p", text: "Technical SEO is not a one-time task. Monitor Search Console for coverage and performance issues, track Core Web Vitals, and review your site after every major release." },
      { type: "h2", text: "Final thoughts" },
      { type: "p", text: "A technically sound website gives every piece of content its best chance to rank. Get the foundations right, keep them healthy, and your SEO and marketing efforts will compound over time." },
    ],
  },
];

export const posts: Post[] = [...articles, ...earlierPosts.map((p) => ({ ...p, takeaways: [], faqs: [] }))];

export const sortedPosts = [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const toSummary = ({ slug, title, description, category, publishedAt, updatedAt, readingMinutes, imageAlt }: Post): PostSummary => ({
  slug,
  title,
  description,
  category,
  publishedAt,
  updatedAt,
  readingMinutes,
  imageAlt,
});

/** Light version for lists, so article text is not sent to the browser. */
export const postSummaries = sortedPosts.map(toSummary);

export const blogCategories = [...new Set(sortedPosts.map((p) => p.category))];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

/** Articles on the same topic first, then those about the same services. */
export function relatedPosts(post: Post, count = 3) {
  const score = (p: Post) =>
    (p.category === post.category ? 2 : 0) + p.relatedServices.filter((s) => post.relatedServices.includes(s)).length * 1.5;
  return posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}

export function postsForService(slug: string, count = 3) {
  return sortedPosts.filter((p) => p.relatedServices.includes(slug)).slice(0, count);
}
