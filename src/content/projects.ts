/**
 * Portfolio / case studies.
 *
 * Only add genuine, completed projects that Devsoftic has permission to show.
 * While this list is empty, the portfolio section shows a "case studies on
 * request" state instead of invented work.
 *
 * Example entry (copy, then replace every value with real project data):
 *
 * {
 *   slug: "project-slug",
 *   name: "Project name",
 *   client: "Client name (with permission)",
 *   industry: "Healthcare",
 *   summary: "One or two sentences on the problem and outcome.",
 *   technologies: ["Next.js", "Node.js", "PostgreSQL"],
 *   image: "/portfolio/project-slug.jpg",   // place the file in /public/portfolio
 *   url: "https://live-project-url.com",     // optional
 * }
 */
export type Project = {
  slug: string;
  name: string;
  client?: string;
  industry: string;
  summary: string;
  technologies: string[];
  image: string;
  url?: string;
};

export const projects: Project[] = [];
