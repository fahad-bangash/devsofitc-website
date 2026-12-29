import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { consultationLabel } from "@/config/navigation";
import { whatsappLink } from "@/config/site";
import { cn } from "@/lib/utils";
import { SocialIcon } from "./social-icons";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-light";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-300 ease-out-soft active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-gradient text-white shadow-brand hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-16px_rgb(0_116_171/0.85)] active:translate-y-0",
  secondary:
    "bg-white text-ink ring-1 ring-line-2 shadow-soft hover:-translate-y-0.5 hover:ring-brand-300 hover:text-brand-800 active:translate-y-0",
  ghost: "text-ink-2 hover:text-brand-800 hover:bg-white/70",
  light:
    "bg-white text-navy-800 shadow-[0_14px_32px_-14px_rgb(0_0_0/0.5)] hover:-translate-y-0.5 hover:bg-brand-50 active:translate-y-0",
  "outline-light": "text-white ring-1 ring-white/30 hover:bg-white/10 hover:ring-white/60",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-7 text-base",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      className="size-4 transition-transform duration-300 ease-out-soft group-hover/btn:translate-x-1"
    />
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant, size, arrow, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

type ConsultationLinkProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
  children?: ReactNode;
};

/** "Free consultation" button: opens a WhatsApp chat with the message already written. */
export function ConsultationLink({ variant, size, className, onClick, children = consultationLabel }: ConsultationLinkProps) {
  const href = whatsappLink();
  if (!href) {
    return (
      <ButtonLink href="/contact" variant={variant} size={size} className={className} onClick={onClick}>
        {children}
      </ButtonLink>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={buttonClasses({ variant, size, className })}
    >
      <SocialIcon network="whatsapp" className="size-4.5" />
      {children}
      <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
    </a>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; size?: Size; arrow?: boolean };

export function Button({ variant, size, arrow, className, children, ...props }: ButtonProps) {
  return (
    <button className={buttonClasses({ variant, size, className })} {...props}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
