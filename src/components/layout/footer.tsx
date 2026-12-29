import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerNav } from "@/config/navigation";
import { activeSocialLinks, siteConfig, whatsappLink } from "@/config/site";
import { Container } from "@/components/ui/primitives";
import { SocialIcon, socialLabels } from "@/components/ui/social-icons";
import { CookieSettingsButton } from "./analytics";
import { CopyrightYear } from "./copyright-year";
import { Logo } from "./logo";

export function Footer() {
  const { contact } = siteConfig;
  const socials = activeSocialLinks();
  const wa = whatsappLink();
  const hasContact = contact.email || contact.phone || contact.address || wa;

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-slate-300">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-dark mask-fade-b opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl"
      />
      <Container className="relative">
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-4">
            <Logo tone="dark" />
            <p className="mt-6 max-w-sm leading-relaxed text-slate-400">{siteConfig.shortDescription}</p>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-2.5" aria-label="Social media">
                {socials.map(({ network, url }) => (
                  <li key={network}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={socialLabels[network] ?? network}
                      className="grid size-10 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-brand-600 hover:ring-brand-500"
                    >
                      <SocialIcon network={network} className="size-4 text-white" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <FooterColumn title="Company" links={footerNav.company} className="lg:col-span-2" />
          <FooterColumn title="Services" links={footerNav.services} className="lg:col-span-3" />

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">Get in touch</h2>
            {hasContact ? (
              <ul className="mt-5 space-y-3.5 text-sm">
                {contact.email && (
                  <li className="flex items-start gap-3">
                    <Mail aria-hidden className="mt-0.5 size-4 text-brand-400" />
                    <a href={`mailto:${contact.email}`} className="hover:text-white">
                      {contact.email}
                    </a>
                  </li>
                )}
                {contact.phone && (
                  <li className="flex items-start gap-3">
                    <Phone aria-hidden className="mt-0.5 size-4 text-brand-400" />
                    <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-white">
                      {contact.phone}
                    </a>
                  </li>
                )}
                {wa && (
                  <li className="flex items-start gap-3">
                    <SocialIcon network="whatsapp" className="mt-0.5 size-4 text-brand-400" />
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      Chat on WhatsApp
                    </a>
                  </li>
                )}
                {contact.address && (
                  <li className="flex items-start gap-3">
                    <MapPin aria-hidden className="mt-0.5 size-4 text-brand-400" />
                    <address className="not-italic">
                      {contact.address.street}, {contact.address.city}, {contact.address.country}
                    </address>
                  </li>
                )}
              </ul>
            ) : (
              <p className="mt-5 text-sm leading-relaxed text-slate-400">
                Tell us about your project and we&apos;ll get back to you with next steps.
              </p>
            )}
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/10 hover:ring-white/30"
            >
              Start a conversation
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear builtIn={new Date().getFullYear()} /> {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {siteConfig.google.analyticsId && (
              <li>
                <CookieSettingsButton className="hover:text-white" />
              </li>
            )}
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  className,
}: {
  title: string;
  links: { label: string; href: string }[];
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
