"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { industries } from "@/content/company";
import { cn } from "@/lib/utils";

/** Eight sectors, one open at a time: side by side on desktop, stacked on mobile. */
export function IndustryPanels() {
  const [active, setActive] = useState(0);

  return (
    <ul className="mt-12 flex flex-col gap-2 lg:mt-16 lg:h-[27rem] lg:flex-row">
      {industries.map(({ slug, title, text, icon: Icon, solutions }, i) => {
        const on = i === active;
        return (
          <li
            key={slug}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            className={cn(
              "relative overflow-hidden rounded-2xl transition-[flex-grow,background-color] duration-700 ease-out-soft lg:min-w-0 lg:basis-0",
              on ? "bg-navy-900 text-white lg:grow-[6]" : "bg-white text-ink lg:grow",
            )}
          >
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`industry-${slug}`}
                onClick={() => setActive(i)}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setActive(i)}
                className="flex w-full items-center gap-4 p-5 text-left focus-visible:-outline-offset-4 lg:absolute lg:inset-0 lg:flex-col lg:items-start lg:justify-between lg:p-6"
              >
                <Icon
                  aria-hidden
                  strokeWidth={1.5}
                  className={cn("size-7 shrink-0 transition-colors duration-500", on ? "text-brand-400" : "text-brand-700")}
                />
                <span
                  className={cn(
                    "font-display text-lg font-semibold whitespace-nowrap transition-opacity duration-300 lg:rotate-180 lg:[writing-mode:vertical-rl]",
                    on && "lg:opacity-0",
                  )}
                >
                  {title}
                </span>
              </button>
            </h3>

            <div
              id={`industry-${slug}`}
              inert={!on}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-500 ease-out-soft lg:pointer-events-none lg:absolute lg:bottom-0 lg:left-0 lg:w-[23rem] xl:w-[28rem]",
                on ? "grid-rows-[1fr] opacity-100 lg:delay-200" : "grid-rows-[0fr] opacity-0 lg:grid-rows-[1fr] lg:duration-150",
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-6 lg:px-6">
                  <p aria-hidden className="hidden font-display text-3xl font-bold tracking-tight lg:block">
                    {title}
                  </p>
                  <p className="leading-relaxed text-slate-300 lg:mt-2">{text}</p>
                  <ul className="mt-4 grid gap-2 text-[0.95rem]">
                    {solutions.map((s) => (
                      <li key={s} className="flex items-center gap-3">
                        <Check aria-hidden className="size-4 shrink-0 text-brand-400" />
                        {s}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/industries#${slug}`}
                    className="pointer-events-auto mt-5 inline-block py-1 font-semibold text-brand-300 underline decoration-brand-300/40 underline-offset-4 hover:decoration-brand-300"
                  >
                    More on {title}
                  </Link>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
