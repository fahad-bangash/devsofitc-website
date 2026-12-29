import { Plus } from "lucide-react";

/** Accessible FAQ accordion using native <details>: works without JavaScript. */
export function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="border-t border-line-2">
      {faqs.map((faq) => (
        <details key={faq.question} name="faq" className="faq group border-b border-line-2">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-ink transition-colors hover:text-brand-800 [&::-webkit-details-marker]:hidden">
            {faq.question}
            <Plus
              aria-hidden
              className="size-5 shrink-0 text-brand-700 transition-transform duration-300 ease-out-soft group-open:rotate-45"
            />
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
