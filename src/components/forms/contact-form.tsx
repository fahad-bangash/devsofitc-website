"use client";

import { trackEvent } from "@/components/layout/analytics";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import { serviceList } from "@/content/service-list";
import {
  budgetOptions,
  serviceOptions,
  toContactInput,
  validateContact,
  type ContactErrors,
  type ContactInput,
} from "@/lib/contact";
import { Button } from "@/components/ui/button";
import { SocialIcon } from "@/components/ui/social-icons";
import { Toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const fieldBase =
  "mt-2 block w-full rounded-xl bg-white px-4 py-3 text-ink ring-1 ring-line-2 transition placeholder:text-dim focus:ring-2 focus:ring-brand-600 focus:outline-none";

/** The visitor's own details as a WhatsApp message, offered when sending fails. */
function whatsappFallback(input: ContactInput) {
  return whatsappLink(
    [
      `Hello ${siteConfig.name},`,
      "",
      "I would like to discuss a project.",
      "",
      `Name: ${input.name.trim()}`,
      `Email: ${input.email.trim()}`,
      `Phone: ${input.phone.trim()}`,
      ...(input.company.trim() ? [`Company: ${input.company.trim()}`] : []),
      `Service: ${input.service}`,
      ...(input.budget ? [`Budget: ${input.budget}`] : []),
      `Project: ${input.message.trim().slice(0, 1500)}`,
    ].join("\n"),
  );
}

/** The contact form, plus a toast that confirms the message was sent. */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const showToast = useCallback(() => setSent(true), []);
  const hideToast = useCallback(() => setSent(false), []);
  return (
    <>
      <ContactFormFields onSent={showToast} />
      {/* Kept outside the form, which is replaced by a thank-you message after sending. */}
      <Toast
        open={sent}
        title="Message sent"
        text="Thank you for contacting Devsoftic. We will get back to you soon."
        onClose={hideToast}
      />
    </>
  );
}

function ContactFormFields({ onSent }: { onSent: () => void }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [serverMessage, setServerMessage] = useState("");
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);
  const [defaultService, setDefaultService] = useState("");
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = performance.now();
    // Preselect a service when arriving from a service page (?service=slug).
    const slug = new URLSearchParams(window.location.search).get("service");
    const match = serviceList.find((s) => s.slug === slug);
    if (match) setDefaultService(match.title);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());
    const input = toContactInput(raw);
    const clientErrors = validateContact(input);
    setErrors(clientErrors);
    setServerMessage("");
    setFallbackHref(null);

    if (Object.keys(clientErrors).length > 0) {
      const first = Object.keys(clientErrors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, website: raw.website ?? "", elapsedMs: Math.round(performance.now() - startedAt.current) }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: ContactErrors };
      if (res.ok && data.ok) {
        setStatus("success");
        onSent();
        trackEvent("generate_lead", { method: "contact_form" });
        form.reset();
        return;
      }
      if (data.errors) setErrors(data.errors);
      if (res.status >= 500) setFallbackHref(whatsappFallback(input));
      setServerMessage(data.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setFallbackHref(whatsappFallback(input));
      setServerMessage("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        ref={(el: HTMLDivElement | null) => el?.focus()}
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        role="status"
        className="flex min-h-[28rem] flex-col items-center justify-center rounded-3xl bg-white p-10 text-center shadow-lift ring-1 ring-line outline-none"
      >
        <span className="grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/50">
          <CircleCheck aria-hidden className="size-8" />
        </span>
        <h2 className="mt-6 text-2xl font-bold text-ink">Thank you, your message is on its way!</h2>
        <p className="mt-3 max-w-md leading-relaxed text-muted">
          We&apos;ve received your project details. A member of our team will review them and get back to you with
          next steps.
        </p>
        <Button variant="secondary" className="mt-8" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </motion.div>
    );
  }

  const field = (name: keyof ContactInput) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    className: cn(fieldBase, errors[name] && "ring-2 ring-red-400 focus:ring-red-500"),
  });

  const error = (name: keyof ContactInput) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600">
        <CircleAlert aria-hidden className="size-3.5" />
        {errors[name]}
      </p>
    ) : null;

  const label = (name: keyof ContactInput, text: string, optional?: boolean) => (
    <label htmlFor={`contact-${name}`} className="text-sm font-semibold text-ink">
      {text}
      {optional ? <span className="ml-1 font-normal text-muted">(optional)</span> : <span aria-hidden className="ml-0.5 text-brand-700">*</span>}
    </label>
  );

  return (
    <form
      onSubmit={onSubmit}
      onChange={(e) => {
        // Clear a field's error as soon as the visitor starts fixing it.
        const name = (e.target as unknown as { name?: string }).name as keyof ContactInput;
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
      }}
      noValidate
      aria-describedby="contact-form-note"
      className="rounded-3xl bg-white p-6 shadow-lift ring-1 ring-line sm:p-10"
    >
      <h2 className="text-2xl font-bold text-ink">Tell us about your project</h2>
      <p id="contact-form-note" className="mt-2 text-sm text-muted">
        Fields marked <span className="text-brand-700">*</span> are required. We&apos;ll only use your details to
        respond to your enquiry.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          {label("name", "Full Name")}
          <input type="text" autoComplete="name" required placeholder="Your name" {...field("name")} />
          {error("name")}
        </div>
        <div>
          {label("email", "Email Address")}
          <input type="email" autoComplete="email" required placeholder="Your email address" {...field("email")} />
          {error("email")}
        </div>
        <div>
          {label("phone", "Phone Number")}
          <input type="tel" autoComplete="tel" required placeholder="Your phone number" {...field("phone")} />
          {error("phone")}
        </div>
        <div>
          {label("company", "Company Name", true)}
          <input type="text" autoComplete="organization" placeholder="Your company name" {...field("company")} />
          {error("company")}
        </div>
        <div>
          {label("service", "Service Interested In")}
          <select required key={defaultService} defaultValue={defaultService} {...field("service")}>
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {error("service")}
        </div>
        <div>
          {label("budget", "Project Budget", true)}
          <select defaultValue="" {...field("budget")}>
            <option value="">Select a range</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          {error("budget")}
        </div>
        <div className="sm:col-span-2">
          {label("message", "Project Description")}
          <textarea
            rows={6}
            required
            placeholder="Tell us about your project"
            {...field("message")}
          />
          {error("message")}
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <AnimatePresence>
        {status === "error" && serverMessage && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-200"
          >
            <p className="flex items-start gap-2">
              <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
              {serverMessage}
            </p>
            {fallbackHref && (
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3 text-ink-2">
                <a
                  href={fallbackHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-emerald-800"
                >
                  <SocialIcon network="whatsapp" className="size-4" />
                  Send it on WhatsApp instead
                </a>
                <span>
                  or email{" "}
                  <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-brand-800 underline underline-offset-2">
                    {siteConfig.contact.email}
                  </a>
                </span>
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <Button type="submit" size="lg" className="mt-8 w-full sm:w-auto" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <LoaderCircle aria-hidden className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <Send aria-hidden className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
          </>
        )}
      </Button>
    </form>
  );
}
