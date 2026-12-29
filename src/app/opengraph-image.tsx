import { renderOgImage, ogSize } from "@/lib/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: AI development and custom software solutions`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    kicker: "AI Development & Custom Software Solutions",
    title: "Building digital solutions that drive your business forward.",
  });
}
