import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { aboutPrinciples, industries } from "@/content/company";
import { serviceList, type ServiceSummary } from "@/content/service-list";
import { companyPageSchema, pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink, ConsultationLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = pageMetadata({
  title: "About Us: Software Company Since 2017",
  description:
    "Meet Devsoftic Technology, a software and AI development company founded in 2017 by Fahad Bangash, CEO and Solution Architect. See what we do and how we work.",
  path: "/about",
});

const { founder, foundingYear, contact } = siteConfig;
const link = "font-medium text-brand-700 underline-offset-4 hover:underline";

/** Company details. Only confirmed facts belong here. */
const details: { label: string; value: ReactNode }[] = [
  { label: "Company", value: siteConfig.name },
  { label: "Founded", value: foundingYear },
  { label: "Founder and CEO", value: founder.name },
  { label: "Business", value: "Software development and IT solutions" },
  { label: "Clients", value: "Startups and businesses worldwide" },
  { label: "Email", value: <a href={`mailto:${contact.email}`} className={link}>{contact.email}</a> },
  { label: "Phone", value: <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={link}>{contact.phone}</a> },
];

const serviceGroups: { title: string; category: ServiceSummary["category"] }[] = [
  { title: "Software and design", category: "build" },
  { title: "AI and automation", category: "intelligence" },
  { title: "Online growth", category: "growth" },
];

/** Page section with a modest heading in the left column and content on the right. */
function ProfileSection({ id, title, tinted, children }: { id: string; title: string; tinted?: boolean; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className={cn("border-t border-line py-14 lg:py-20", !tinted && "bg-white")}>
      <Container className="grid gap-8 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <h2 id={id} className="text-2xl leading-snug font-bold text-ink">
          {title}
        </h2>
        <Reveal y={12}>{children}</Reveal>
      </Container>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className="bg-white pt-32 pb-14 sm:pt-36 lg:pb-20">
        <Container>
          <Breadcrumbs items={[{ name: "About Us", path: "/about" }]} />
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
            <div>
              <h1 className="text-3xl leading-tight font-bold text-ink sm:text-4xl">About {siteConfig.name}</h1>
              <div className="mt-5 max-w-xl space-y-4 leading-relaxed text-muted">
                <p className="text-lg leading-relaxed text-ink-2">
                  We are a software development company that designs, builds and supports digital products for startups
                  and established businesses.
                </p>
                <p>
                  Our work covers custom software, web and mobile apps, AI solutions and SaaS platforms. We work as an
                  extension of your team, from the first conversation to support after launch.
                </p>
                <p>
                  We choose proven technology, keep the scope focused on results, and ship in short steps so you can
                  see progress and steer it.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <ConsultationLink />
                <ButtonLink href="/services" variant="secondary">
                  View our services
                </ButtonLink>
              </div>
            </div>

            <dl className="self-start rounded-2xl px-6 py-2 ring-1 ring-line-2">
              {details.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-3.5 text-[0.95rem] last:border-0 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-medium break-words text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <ProfileSection id="leadership-title" title="Leadership" tinted>
        <div className="grid gap-8 sm:grid-cols-[12rem_1fr] sm:gap-12">
          <figure className="text-center">
            <Image
              src={founder.photo}
              alt={`${founder.name}, ${founder.role} of ${siteConfig.shortName}`}
              width={1000}
              height={1000}
              sizes="192px"
              className="mx-auto size-48 rounded-full object-cover shadow-soft ring-4 ring-white"
            />
            <figcaption className="mt-5">
              <span className="block text-lg font-bold text-ink">{founder.name}</span>
              <span className="mt-0.5 block text-sm leading-relaxed text-muted">
                {founder.role}
                <br />
                {founder.expertise}
              </span>
            </figcaption>
          </figure>
          <div className="max-w-2xl space-y-4 leading-relaxed text-ink-2">
            <p>
              I founded Devsoftic in {foundingYear} with a simple belief: a business deserves a technology partner that
              listens first, builds well and tells the truth along the way.
            </p>
            <p>
              As a Solution Architect, I look at the whole picture before anyone writes code: how your business works,
              who will use the product, and what it needs to handle as you grow. Getting those decisions right early is
              what keeps software reliable, secure and affordable to change later.
            </p>
            <p>If you have an idea or a problem worth solving, I would be glad to hear about it.</p>
          </div>
        </div>
      </ProfileSection>

      <ProfileSection id="mission-title" title="Mission and vision">
        <dl className="grid gap-8 sm:grid-cols-2 sm:gap-12">
          <div>
            <dt className="font-bold text-ink">Our mission</dt>
            <dd className="mt-2 leading-relaxed text-muted">
              To help businesses grow by building digital solutions that are useful, reliable and built to last.
            </dd>
          </div>
          <div>
            <dt className="font-bold text-ink">Our vision</dt>
            <dd className="mt-2 leading-relaxed text-muted">
              To be the technology partner businesses trust for innovation, quality and long-term growth.
            </dd>
          </div>
        </dl>
      </ProfileSection>

      <ProfileSection id="services-title" title="What we do" tinted>
        <div className="grid gap-10 sm:grid-cols-3">
          {serviceGroups.map(({ title, category }) => (
            <div key={category}>
              <h3 className="text-base font-bold tracking-normal text-ink">{title}</h3>
              <ul className="mt-3">
                {serviceList
                  .filter((s) => s.category === category)
                  .map(({ slug, navTitle }) => (
                    <li key={slug}>
                      <Link
                        href={`/services/${slug}`}
                        className="inline-block py-1.5 text-muted underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
                      >
                        {navTitle}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 border-t border-line-2 pt-6 leading-relaxed text-muted">
          <span className="font-bold text-ink">Industries: </span>
          {industries.map((i) => i.title).join(", ")}.{" "}
          <Link href="/industries" className={link}>
            See industry solutions
          </Link>
        </p>
      </ProfileSection>

      <ProfileSection id="values-title" title="Our values">
        <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {aboutPrinciples.map(({ title, text }) => (
            <div key={title}>
              <dt className="font-bold text-ink">{title}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </ProfileSection>

      <section aria-labelledby="talk-title" className="bg-navy-900 py-12 text-white lg:py-14">
        <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="talk-title" className="text-2xl font-bold">
              Discuss your project with us
            </h2>
            <p className="mt-2 leading-relaxed text-slate-300">
              Tell us your goals and we&apos;ll suggest an approach and clear next steps.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ConsultationLink variant="light" />
            <ButtonLink href="/contact" variant="outline-light">
              Contact us
            </ButtonLink>
          </div>
        </Container>
      </section>
      <JsonLd data={companyPageSchema("AboutPage", "/about")} />
    </>
  );
}
