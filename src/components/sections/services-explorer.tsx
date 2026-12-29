"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { serviceList } from "@/content/service-list";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Service index. On large screens, pointing at (or tabbing to) a service draws
 * its icon and lists what is included in the panel alongside. On small screens
 * it is a plain list of links with descriptions.
 */
export function ServicesExplorer({ included }: { included: Record<string, string[]> }) {
  const [active, setActive] = useState(0);
  const service = serviceList[active];
  const Icon = service.icon;

  return (
    <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <ul className="border-t border-line-2">
        {serviceList.map((s, i) => {
          const RowIcon = s.icon;
          const on = i === active;
          return (
            <li key={s.slug} className="relative isolate border-b border-line-2">
              {on && (
                <motion.span
                  layoutId="service-highlight"
                  aria-hidden
                  className="absolute inset-0 -z-10 hidden bg-white shadow-soft lg:block"
                  style={{ borderRadius: 14 }}
                  transition={{ type: "spring", stiffness: 420, damping: 38 }}
                />
              )}
              <Link
                href={`/services/${s.slug}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex items-start gap-4 py-4.5 lg:items-center lg:px-5 lg:py-4"
              >
                <RowIcon aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-700 lg:hidden" />
                <span className="flex-1">
                  <span
                    className={cn(
                      "block font-display text-lg leading-snug font-semibold tracking-tight text-ink transition-transform duration-300 ease-out-soft lg:text-xl",
                      on && "lg:translate-x-1",
                    )}
                  >
                    {s.title}
                  </span>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted lg:sr-only">{s.short}</span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  className={cn(
                    "mt-1 size-5 shrink-0 text-dim transition-all duration-300 ease-out-soft lg:mt-0",
                    on ? "lg:text-brand-700" : "lg:-translate-x-1 lg:translate-y-1 lg:opacity-0",
                  )}
                />
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Visual companion to the list; the same details live on each linked page. */}
      <div aria-hidden className="hidden lg:block">
        <div className="sticky top-28 h-[33rem] overflow-hidden rounded-3xl bg-navy-900 p-9 text-white">
          <div className="absolute inset-0 bg-grid-dark" />
          <div key={service.slug} className="relative flex h-full flex-col">
            <Icon className="draw-icon size-28 text-brand-400" strokeWidth={0.9} />
            <motion.p
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease }}
              className="mt-8 text-xl leading-snug font-medium text-balance"
            >
              {service.short}
            </motion.p>
            <motion.ul
              className="mt-auto grid gap-2.5 text-[0.95rem] text-slate-200"
              initial="hidden"
              animate="shown"
              variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.045, delayChildren: 0.08 } } }}
            >
              {(included[service.slug] ?? []).map((item) => (
                <motion.li
                  key={item}
                  variants={{ hidden: { opacity: 0, x: 14 }, shown: { opacity: 1, x: 0 } }}
                  transition={{ duration: 0.4, ease }}
                  className="flex items-center gap-3"
                >
                  <Check className="size-4 shrink-0 text-brand-400" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </div>
  );
}
