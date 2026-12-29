import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { HeadingWords } from "./split-text";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function Section({
  id,
  className,
  children,
  labelledBy,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-20 sm:py-24 lg:py-28", className)}>
      {children}
    </section>
  );
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase",
        tone === "light"
          ? "bg-white text-brand-800 ring-1 ring-line shadow-soft"
          : "bg-white/10 text-brand-200 ring-1 ring-white/15",
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-brand-500 shadow-[0_0_0_3px_rgb(0_189_255/0.2)]" />
      {children}
    </span>
  );
}

export function SectionHeading({
  id,
  title,
  description,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  className,
}: {
  id?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "", className)}>
      <Tag
        id={id}
        className={cn(
          "text-[2rem] leading-[1.08] font-bold sm:text-[2.6rem] lg:text-[3.25rem]",
          tone === "light" ? "text-ink" : "text-white",
        )}
      >
        {typeof title === "string" ? <HeadingWords text={title} /> : title}
      </Tag>
      {description && (
        <p className={cn("mt-5 max-w-2xl text-lg leading-relaxed", align === "center" && "mx-auto", tone === "light" ? "text-muted" : "text-slate-300")}>
          {description}
        </p>
      )}
    </div>
  );
}

export function IconBadge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-grid size-12 place-items-center rounded-xl bg-linear-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-200/70",
        className,
      )}
    >
      {children}
    </span>
  );
}
