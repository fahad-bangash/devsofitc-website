import { serviceList } from "@/content/service-list";

/** Shared contact-form schema, used by both the form and the API route. */
export const budgetOptions = [
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Not sure yet",
] as const;

export const serviceOptions = [...serviceList.map((s) => s.title), "Something else"];

export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s().-]{7,20}$/;

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (input.name.trim().length < 2) errors.name = "Please enter your full name.";
  else if (input.name.length > 100) errors.name = "Name is too long.";

  if (input.email.length > 254 || !EMAIL_RE.test(input.email.trim())) errors.email = "Please enter a valid email address.";

  if (!PHONE_RE.test(input.phone.trim())) errors.phone = "Please enter a valid phone number, including country code.";

  if (input.company.length > 120) errors.company = "Company name is too long.";

  if (!serviceOptions.includes(input.service)) errors.service = "Please choose the service you're interested in.";

  if (input.budget && !(budgetOptions as readonly string[]).includes(input.budget)) errors.budget = "Please choose a budget range.";

  const msg = input.message.trim();
  if (msg.length < 20) errors.message = "Please tell us a bit more about your project (at least 20 characters).";
  else if (msg.length > 5000) errors.message = "Please keep your message under 5,000 characters.";

  return errors;
}

export function toContactInput(raw: Record<string, unknown>): ContactInput {
  const s = (k: string) => (typeof raw[k] === "string" ? (raw[k] as string) : "");
  return {
    name: s("name"),
    email: s("email"),
    phone: s("phone"),
    company: s("company"),
    service: s("service"),
    budget: s("budget"),
    message: s("message"),
  };
}
