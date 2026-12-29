import { whatsappLink } from "@/config/site";
import { SocialIcon } from "@/components/ui/social-icons";

/** Floating WhatsApp button. Renders only when an official number is configured. */
export function WhatsAppButton() {
  const href = whatsappLink();
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Devsoftic on WhatsApp"
      className="fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-[#1fa855] text-white shadow-[0_14px_30px_-10px_rgb(31_168_85/0.7)] transition hover:-translate-y-0.5 hover:bg-[#1a9149]"
    >
      <SocialIcon network="whatsapp" className="size-7" />
    </a>
  );
}
