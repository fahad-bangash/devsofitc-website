import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceSummary } from "@/content/service-list";

/** Compact service link used for related services. */
export function ServiceCard({ service }: { service: ServiceSummary }) {
  const Icon = service.icon;
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col rounded-2xl bg-white p-7 ring-1 ring-line-2 transition-[box-shadow,background-color] duration-300 hover:shadow-lift hover:ring-brand-600"
    >
      <span className="flex items-start justify-between">
        <Icon aria-hidden className="size-8 text-brand-700" strokeWidth={1.5} />
        <ArrowUpRight
          aria-hidden
          className="size-5 text-dim transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-700"
        />
      </span>
      <h3 className="mt-6 text-xl font-bold text-ink">{service.title}</h3>
      <p className="mt-2 leading-relaxed text-muted">{service.short}</p>
    </Link>
  );
}
