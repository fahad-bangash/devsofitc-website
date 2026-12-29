/**
 * Client testimonials.
 *
 * Only publish genuine testimonials from real clients who agreed to be quoted.
 * When this list is empty, the testimonials section is hidden in production;
 * in development it renders clearly labelled placeholders (see
 * `placeholderTestimonials`) so the layout can be reviewed.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company?: string;
  isPlaceholder?: boolean;
};

export const testimonials: Testimonial[] = [];

export const placeholderTestimonials: Testimonial[] = [
  {
    quote: "PLACEHOLDER: replace with a genuine client testimonial describing the project and its outcome.",
    name: "Client Name",
    role: "Role, Company",
    isPlaceholder: true,
  },
  {
    quote: "PLACEHOLDER: replace with a genuine client testimonial. Keep it specific, honest and approved by the client.",
    name: "Client Name",
    role: "Role, Company",
    isPlaceholder: true,
  },
  {
    quote: "PLACEHOLDER: replace with a genuine client testimonial, or remove this section until one is available.",
    name: "Client Name",
    role: "Role, Company",
    isPlaceholder: true,
  },
];
