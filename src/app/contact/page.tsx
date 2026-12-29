import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CalendarCheck, FileSearch, Mail, MessagesSquare, Phone } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import { companyPageSchema, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Section } from "@/components/ui/primitives";
import { SocialIcon } from "@/components/ui/social-icons";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us for a Free Consultation",
  description:
    "Talk to Devsoftic Technology about your AI, software, web or mobile app project. Email, call or WhatsApp us for a free consultation and clear next steps.",
  path: "/contact",
});

const nextSteps = [
  { icon: FileSearch, title: "We review your brief", text: "Our team reads your project details and prepares relevant questions." },
  { icon: MessagesSquare, title: "Free consultation call", text: "We discuss goals, scope and constraints, and share initial recommendations." },
  { icon: CalendarCheck, title: "Proposal & roadmap", text: "You receive a clear proposal with approach, timeline and estimate." },
];

export default function ContactPage() {
  const { contact } = siteConfig;
  const wa = whatsappLink();
  const channels = [
    contact.email && { icon: <Mail aria-hidden className="size-5" />, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    contact.phone && { icon: <Phone aria-hidden className="size-5" />, label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    wa && { icon: <SocialIcon network="whatsapp" className="size-5" />, label: "WhatsApp", value: "Chat with us", href: wa },
  ].filter(Boolean) as { icon: ReactNode; label: string; value: string; href: string }[];

  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Contact Us", path: "/contact" }]}
        title="Let&apos;s talk about your next project"
        description="Share a few details about what you're building. We'll get back to you with thoughtful questions, initial recommendations and clear next steps."
      />

      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <ContactForm />

          <aside className="space-y-6 lg:pt-2">
            <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-8 text-white">
              <div aria-hidden className="absolute inset-0 bg-grid-dark mask-radial" />
              <div aria-hidden className="absolute -top-16 -right-16 size-56 rounded-full bg-brand-500/30 blur-3xl" />
              <div className="relative">
                <h2 className="text-xl font-bold">What happens next?</h2>
                <ol className="mt-6 space-y-6">
                  {nextSteps.map(({ icon: Icon, title, text }, i) => (
                    <li key={title} className="flex gap-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-400/25">
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-semibold">
                          <span className="sr-only">Step {i + 1}: </span>
                          {title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300">{text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {channels.length > 0 && (
              <div className="rounded-3xl bg-white p-8 shadow-soft ring-1 ring-line">
                <h2 className="text-lg font-bold text-ink">Prefer to reach us directly?</h2>
                <ul className="mt-5 space-y-4">
                  {channels.map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-center gap-4"
                      >
                        <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                          {c.icon}
                        </span>
                        <span>
                          <span className="block text-xs font-semibold text-muted">{c.label}</span>
                          <span className="block font-semibold text-ink group-hover:text-brand-800">{c.value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-3xl bg-white p-8 shadow-soft ring-1 ring-line">
              <h2 className="text-lg font-bold text-ink">Working with clients worldwide</h2>
              <p className="mt-2 leading-relaxed text-muted">
                We collaborate remotely with startups and businesses across time zones, with regular calls, shared
                project boards and transparent progress updates.
              </p>
            </div>
          </aside>
        </Container>
      </Section>
      <JsonLd data={companyPageSchema("ContactPage", "/contact")} />
    </>
  );
}
