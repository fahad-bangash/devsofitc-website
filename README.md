# Devsoftic Technology — Website

Marketing website for [devsoftic.com](https://devsoftic.com), built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, Motion (Framer Motion) and Lucide icons.

## Getting started

```bash
npm install
cp .env.example .env.local   # configure contact-form delivery
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Where to edit content

| What | File |
| --- | --- |
| Company name, URL, **contact details, WhatsApp, address, social links** | `src/config/site.ts` |
| Navigation & footer links | `src/config/navigation.ts` |
| Service list (cards, menu) | `src/content/service-list.ts` |
| Service page content (copy, FAQs, tech) | `src/content/services.ts` |
| Technology icons and labels | `src/content/technologies.ts` |
| Values, reasons, process, industries | `src/content/company.ts` |
| Portfolio projects | `src/content/projects.ts` (+ images in `public/portfolio/`) |
| Testimonials | `src/content/testimonials.ts` |
| Blog posts | `src/content/articles/*.ts` (new) and `src/content/blog.ts` (earlier) |
| Blog pictures | `public/blog/<slug>.webp`, drawn by `node scripts/generate-blog-images.mjs` |
| Design tokens (colours, fonts, shadows) | `src/app/globals.css` |

Empty contact/social fields are hidden everywhere and left out of structured data, so no detail is ever invented.

## Before launch: checklist

- [ ] Add social profiles and a postal address in `src/config/site.ts` if applicable (email, phone and WhatsApp are set).
- [ ] Run `npm run setup-email` to save and test `SMTP_PASSWORD` (the info@devsoftic.com mailbox password) in `.env.local` **and** in the hosting environment. Other delivery options are in `.env.example`. Until one is set, the form shows an error with a WhatsApp button.
- [ ] Confirm the service list matches Devsoftic's actual offerings.
- [ ] Add genuine portfolio projects and testimonials (both sections stay hidden or show an honest fallback until then).
- [ ] Have the Privacy Policy and Terms reviewed by a legal professional.
- [ ] Submit `https://devsoftic.com/sitemap.xml` in Google Search Console.

## Brand assets

The original logo is stored in `assets/logo-source.png`. Regenerate the trimmed mark, favicon and app icons with:

```bash
node scripts/generate-brand-assets.mjs
```

## SEO features

Per-page metadata & canonicals, Open Graph/X cards with generated OG images, JSON-LD (Organization/ProfessionalService, WebSite, Service, FAQPage, BreadcrumbList, BlogPosting), `sitemap.xml`, `robots.txt`, web manifest, semantic headings and breadcrumbs. All pages are statically prerendered.
