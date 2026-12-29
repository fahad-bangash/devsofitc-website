"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";

const KEY = "devsoftic-analytics";
const CHANGED = "devsoftic-analytics-changed";
type Choice = "granted" | "denied" | "unset" | "loading";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends an event to Google Analytics. Does nothing until a visitor has accepted. */
export function trackEvent(name: string, params?: Record<string, string>) {
  window.gtag?.("event", name, params);
}

function readChoice(): Choice {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "granted" || saved === "denied" ? saved : "unset";
  } catch {
    return "denied"; // Storage is blocked, so a choice could not be remembered.
  }
}

function saveChoice(choice: "granted" | "denied" | null) {
  if (choice) localStorage.setItem(KEY, choice);
  else localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(CHANGED));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Google Analytics with consent: nothing is loaded from Google before "Accept". */
export function Analytics({ analyticsId, tagManagerId }: { analyticsId: string; tagManagerId: string }) {
  const choice = useSyncExternalStore<Choice>(subscribe, readChoice, () => "loading");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.("a")?.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) trackEvent("contact_click", { method: "whatsapp" });
      else if (href.startsWith("tel:")) trackEvent("contact_click", { method: "phone" });
      else if (href.startsWith("mailto:")) trackEvent("contact_click", { method: "email" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (choice === "granted") {
    return (
      <>
        <Script id="ga-setup" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());${tagManagerId ? "" : `gtag('config','${analyticsId}');`}`}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/${tagManagerId ? `gtm.js?id=${tagManagerId}` : `gtag/js?id=${analyticsId}`}`}
          strategy="afterInteractive"
        />
      </>
    );
  }
  if (choice !== "unset") return null;

  return (
    <section
      aria-label="Analytics cookies"
      className="fixed bottom-4 left-4 z-40 w-[calc(100%-6.5rem)] max-w-sm rounded-2xl bg-white p-5 shadow-lift ring-1 ring-line-2"
    >
      <p className="text-sm leading-relaxed text-ink-2">
        May we use Google Analytics cookies to see which pages are useful?{" "}
        <Link href="/privacy-policy" className="font-semibold text-brand-700 underline underline-offset-2">
          Privacy policy
        </Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => saveChoice("granted")}
          className="cursor-pointer rounded-full bg-navy-700 px-5 py-2 text-sm font-semibold text-white hover:bg-navy-800"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => saveChoice("denied")}
          className="cursor-pointer rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink ring-1 ring-line-2 hover:ring-brand-300"
        >
          Decline
        </button>
      </div>
    </section>
  );
}

/** Lets visitors change their mind. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        const wasGranted = readChoice() === "granted";
        saveChoice(null);
        // A script that has already run can only be stopped by reloading the page.
        if (wasGranted) window.location.reload();
      }}
    >
      Cookie settings
    </button>
  );
}
