import { NextResponse, type NextRequest } from "next/server";
import nodemailer from "nodemailer";
import { absoluteUrl, siteConfig } from "@/config/site";
import { emailLogo } from "@/lib/email-logo";
import { toContactInput, validateContact, type ContactInput } from "@/lib/contact";

/**
 * Contact form endpoint.
 *
 * Spam protection: honeypot field, minimum fill time, per-IP rate limit and
 * strict server-side validation.
 *
 * Delivery (configure one in your environment, see .env.example):
 *  - SMTP_PASSWORD: email through the company mailbox (host and user have defaults)
 *  - CONTACT_WEBHOOK_URL: JSON POST to any webhook (CRM, Zapier, Make, Slack…)
 *  - RESEND_API_KEY + CONTACT_FROM_EMAIL: email via Resend
 *
 * Emails go to CONTACT_TO_EMAIL (one or more addresses, separated by commas), or the address in site.ts when it is not set.
 */

const MIN_FILL_MS = 3000;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  // Forget visitors whose window has passed so the map cannot grow forever.
  for (const [key, times] of hits) {
    if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key);
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

const fieldLabels: [keyof ContactInput, string][] = [
  ["name", "Name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["company", "Company"],
  ["service", "Service"],
  ["budget", "Budget"],
  ["message", "Project"],
];

const LOGO_CID = "devsoftic-logo";

/** Builds the email that lands in the company inbox. */
function buildEmail(data: ContactInput, logoSrc: string) {
  const filled = fieldLabels.filter(([key]) => data[key].trim());
  const rows = filled
    .map(
      ([key, label]) =>
        `<tr><td style="padding:12px 16px 12px 0;border-top:1px solid #e3ebf6;vertical-align:top;width:90px;color:#56637f">${label}</td><td style="padding:12px 0;border-top:1px solid #e3ebf6;color:#0a1a3a;font-weight:bold">${escapeHtml(data[key].trim()).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");
  const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();
  return {
    subject: `New project enquiry from ${oneLine(data.name)}${data.company.trim() ? ` (${oneLine(data.company)})` : ""}`,
    text: filled.map(([key, label]) => `${label}: ${data[key].trim()}`).join("\n"),
    // Tables and inline styles, because email apps ignore most modern CSS.
    html: `<div style="margin:0;padding:24px 12px;background:#f1f6fc;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5">
<table role="presentation" cellpadding="0" cellspacing="0" align="center" style="width:100%;max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #dfe8f3;border-radius:16px">
<tr><td style="padding:24px 28px;border-bottom:3px solid #00bdff"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="padding-right:14px"><img src="${logoSrc}" width="${emailLogo.width}" height="${emailLogo.height}" alt="Devsoftic logo" style="display:block;border:0"></td>
<td><div style="font-size:24px;line-height:1.1;font-weight:bold;color:#14296a">Devsoftic</div><div style="margin-top:4px;font-size:11px;letter-spacing:4px;color:#0074ab">TECHNOLOGY</div></td>
</tr></table></td></tr>
<tr><td style="padding:28px">
<h1 style="margin:0 0 6px;font-size:20px;color:#0a1a3a">New project enquiry</h1>
<p style="margin:0 0 20px;color:#56637f">${escapeHtml(oneLine(data.name))} sent this from the contact form.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%">${rows}</table>
<p style="margin:20px 0 0;color:#56637f">Reply to this email to answer ${escapeHtml(oneLine(data.name))} directly.</p>
</td></tr></table></div>`,
  };
}

async function deliver(data: ContactInput) {
  const { SMTP_PASSWORD, CONTACT_WEBHOOK_URL, RESEND_API_KEY } = process.env;
  const to = (process.env.CONTACT_TO_EMAIL || siteConfig.contact.email).split(",").map((address) => address.trim()).filter(Boolean);

  if (SMTP_PASSWORD) {
    const port = Number(process.env.SMTP_PORT) || 465;
    const user = process.env.SMTP_USER || siteConfig.contact.email;
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "mail.devsoftic.com",
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: { user, pass: SMTP_PASSWORD },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    await transport.sendMail({
      from: { name: siteConfig.shortName, address: user },
      to,
      replyTo: { name: data.name.trim(), address: data.email.trim() },
      ...buildEmail(data, `cid:${LOGO_CID}`),
      attachments: [
        { filename: "devsoftic-logo.png", content: Buffer.from(emailLogo.base64, "base64"), cid: LOGO_CID, contentType: "image/png", contentDisposition: "inline" },
      ],
    });
    return true;
  }

  if (CONTACT_WEBHOOK_URL) {
    const res = await fetch(CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "contact_form", ...data, submittedAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return true;
  }

  if (RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Devsoftic <onboarding@resend.dev>",
        to,
        reply_to: data.email.trim(),
        ...buildEmail(data, absoluteUrl(siteConfig.logo.mark)),
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    return true;
  }

  return false;
}

const DELIVERY_ERROR = "We couldn't send your message just now. Your details are still in the form.";

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null) throw new Error("Not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never see or fill this field. Pretend success for bots.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const elapsedMs = Number(body.elapsedMs);
  if (!Number.isFinite(elapsedMs) || elapsedMs < MIN_FILL_MS) {
    return NextResponse.json({ ok: false, error: "Please take a moment to complete the form, then try again." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many submissions. Please try again later." }, { status: 429 });
  }

  const input = toContactInput(body);
  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  try {
    if (!(await deliver(input))) {
      // Never report success for a message nobody will receive, even in development.
      console.error("[contact] No delivery method configured. Set SMTP_PASSWORD (see .env.example).");
      return NextResponse.json({ ok: false, error: DELIVERY_ERROR }, { status: 503 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Delivery failed:", err);
    return NextResponse.json({ ok: false, error: DELIVERY_ERROR }, { status: 502 });
  }
}
