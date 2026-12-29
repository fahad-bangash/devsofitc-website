"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { serviceList } from "@/content/service-list";
import { ConsultationLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    // Keep keyboard and screen-reader focus inside the open mobile menu.
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    behind.forEach((el) => (el.inert = mobileOpen));
    // The menu is hidden from lg up, so close it (and unlock scrolling) on resize.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onDesktop = () => desktop.matches && setMobileOpen(false);
    desktop.addEventListener("change", onDesktop);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
      desktop.removeEventListener("change", onDesktop);
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const hoverOpenedAt = useRef(0);
  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (!servicesOpen) hoverOpenedAt.current = Date.now();
    setServicesOpen(true);
  };
  // A click right after hover-open (same pointer movement) keeps the menu open.
  const toggleServices = () => {
    if (servicesOpen && Date.now() - hoverOpenedAt.current < 500) return;
    setServicesOpen((v) => !v);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="sr-only rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-soft focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
      >
        Skip to content
      </a>
      <div
        className={cn(
          "transition-all duration-500 ease-out-soft",
          scrolled ? "py-2.5" : "py-4 lg:py-5",
        )}
      >
        <div className="mx-auto w-full max-w-7xl px-3 sm:px-4 lg:px-6">
          <div
            className={cn(
              "flex items-center justify-between gap-4 rounded-full px-3 py-2 pl-4 transition-all duration-500 ease-out-soft sm:pl-5",
              scrolled || mobileOpen
                ? "bg-white/85 shadow-[0_10px_40px_-18px_rgb(14_32_74/0.35)] ring-1 ring-line backdrop-blur-xl"
                : "bg-white/40 ring-1 ring-white/60 backdrop-blur-md",
            )}
          >
            <Logo priority />

            <nav aria-label="Main" className="hidden lg:block">
              <ul
                className="flex items-center gap-1 rounded-full bg-surface-2/70 p-1 ring-1 ring-line"
                onPointerLeave={() => setHovered(null)}
              >
                {mainNav
                  .filter((item) => item.href !== "/contact")
                  .map((item) => {
                    const active = isActive(pathname, item.href);
                    const linkClass = cn(
                      "relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                      active ? "text-navy-800" : "text-ink-2 hover:text-brand-800",
                    );
                    const pill = (hovered ? hovered === item.href : active) && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white shadow-soft ring-1 ring-line"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    );

                    if (item.children) {
                      return (
                        <li
                          key={item.href}
                          className="relative isolate"
                          onPointerEnter={() => setHovered(item.href)}
                          onMouseEnter={openServices}
                          onMouseLeave={scheduleClose}
                          onBlur={(e) => {
                            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false);
                          }}
                        >
                          <div className="flex items-center">
                            <Link href={item.href} className={cn(linkClass, "pr-1.5")} aria-current={active ? "page" : undefined}>
                              {pill}
                              {item.label}
                            </Link>
                            <button
                              type="button"
                              aria-expanded={servicesOpen}
                              aria-controls="services-menu"
                              aria-label="Show all services"
                              onClick={toggleServices}
                              className="grid size-7 place-items-center rounded-full text-ink-2 hover:text-brand-800"
                            >
                              <ChevronDown
                                aria-hidden
                                className={cn("size-4 transition-transform duration-300", servicesOpen && "rotate-180")}
                              />
                            </button>
                          </div>
                          <AnimatePresence>
                            {servicesOpen && (
                              <motion.div
                                id="services-menu"
                                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                                className="absolute top-full left-1/2 w-[min(760px,90vw)] -translate-x-1/2 pt-4"
                              >
                                <div className="overflow-hidden rounded-3xl bg-white p-3 shadow-lift ring-1 ring-line">
                                  <ul className="grid grid-cols-2 gap-1">
                                    {serviceList.map((s) => {
                                      const Icon = s.icon;
                                      return (
                                        <li key={s.slug}>
                                          <Link
                                            href={`/services/${s.slug}`}
                                            onClick={() => setServicesOpen(false)}
                                            className="group/item flex gap-3 rounded-2xl p-3 transition-colors hover:bg-surface-2"
                                          >
                                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-colors group-hover/item:bg-brand-gradient group-hover/item:text-white">
                                              <Icon aria-hidden className="size-5" />
                                            </span>
                                            <span>
                                              <span className="block text-sm font-semibold text-ink">{s.navTitle}</span>
                                              <span className="mt-0.5 line-clamp-1 block text-xs text-muted">{s.short}</span>
                                            </span>
                                          </Link>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                  <div className="mt-2 flex items-center justify-between rounded-2xl bg-navy-900 px-5 py-4 text-white">
                                    <p className="text-sm text-slate-300">
                                      Not sure what you need? <span className="text-white">We&apos;ll help you scope it.</span>
                                    </p>
                                    <Link
                                      href="/services"
                                      onClick={() => setServicesOpen(false)}
                                      className="inline-flex items-center gap-1 text-sm font-semibold text-brand-300 hover:text-white"
                                    >
                                      All services <ArrowUpRight aria-hidden className="size-4" />
                                    </Link>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    }
                    return (
                      <li key={item.href} className="relative isolate" onPointerEnter={() => setHovered(item.href)}>
                        <Link href={item.href} className={linkClass} aria-current={active ? "page" : undefined}>
                          {pill}
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/contact"
                className={cn(
                  "hidden rounded-full px-3 py-2 text-sm font-medium transition-colors xl:inline-flex",
                  isActive(pathname, "/contact") ? "text-brand-800" : "text-ink-2 hover:text-brand-800",
                )}
              >
                Contact Us
              </Link>
              <span className="hidden sm:block">
                <ConsultationLink size="sm" />
              </span>
              <button
                type="button"
                className="grid size-11 place-items-center rounded-full bg-white text-ink ring-1 ring-line lg:hidden"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && <MobileMenu pathname={pathname} onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </header>
  );
}

const menuItem = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } },
};

function MobileMenu({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const [servicesExpanded, setServicesExpanded] = useState(false);
  return (
    <motion.div
      id="mobile-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 top-0 -z-10 bg-canvas/95 backdrop-blur-xl lg:hidden"
    >
      <motion.nav
        aria-label="Mobile"
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -8, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-full flex-col overflow-y-auto px-5 pt-24 pb-8"
      >
        <motion.ul
          className="divide-y divide-line-2"
          initial="hidden"
          animate="shown"
          variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.045 } } }}
        >
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href);
            if (item.children) {
              return (
                <motion.li key={item.href} variants={menuItem} className="py-1">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn("py-3 font-display text-2xl font-bold tracking-tight", active ? "text-brand-700" : "text-ink")}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={servicesExpanded}
                      aria-label="Toggle services list"
                      onClick={() => setServicesExpanded((v) => !v)}
                      className="grid size-10 place-items-center rounded-full bg-white ring-1 ring-line"
                    >
                      <ChevronDown aria-hidden className={cn("size-5 transition-transform", servicesExpanded && "rotate-180")} />
                    </button>
                  </div>
                  <AnimatePresence initial={false}>
                    {servicesExpanded && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="grid gap-1 overflow-hidden pb-3"
                      >
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className="block rounded-xl px-3 py-2.5 text-[0.95rem] text-ink-2 hover:bg-white"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            }
            return (
              <motion.li key={item.href} variants={menuItem} className="py-1">
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={cn("block py-3 font-display text-2xl font-bold tracking-tight", active ? "text-brand-700" : "text-ink")}
                >
                  {item.label}
                </Link>
              </motion.li>
            );
          })}
        </motion.ul>
        <ConsultationLink onClick={onClose} size="lg" className="mt-8 w-full" />
      </motion.nav>
    </motion.div>
  );
}
