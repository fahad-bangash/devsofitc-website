import { getService, services } from "@/content/services";
import { renderOgImage, ogSize } from "@/lib/og";

export const alt = "Devsoftic Technology service";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  return renderOgImage({ kicker: service?.title ?? "Services", title: service?.headline ?? "Devsoftic Technology" });
}
