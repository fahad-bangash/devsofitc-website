import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Official Devsoftic logo mark (unaltered, proportions preserved) paired with
 * the company name set in the brand typeface.
 */
export function Logo({
  tone = "light",
  className,
  priority,
  onClick,
}: {
  tone?: "light" | "dark";
  className?: string;
  priority?: boolean;
  onClick?: () => void;
}) {
  const { mark, markWidth, markHeight } = siteConfig.logo;
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <Image
        src={mark}
        alt=""
        width={markWidth}
        height={markHeight}
        loading={priority ? "eager" : "lazy"}
        className="h-9 w-auto transition-transform duration-500 ease-out-soft group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.2rem] font-extrabold tracking-tight",
            tone === "light" ? "text-navy-800" : "text-white",
          )}
        >
          Devsoftic{" "}
        </span>
        <span
          className={cn(
            "mt-1 text-[0.6rem] font-semibold tracking-[0.32em] uppercase",
            tone === "light" ? "text-brand-700" : "text-brand-300",
          )}
        >
          Technology
        </span>
      </span>
      <span className="sr-only"> home</span>
    </Link>
  );
}
