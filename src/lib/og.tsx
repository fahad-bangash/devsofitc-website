import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };

let logoDataUri: Promise<string> | null = null;
function getLogo() {
  logoDataUri ??= readFile(join(process.cwd(), "public", siteConfig.logo.mark)).then(
    (buf) => `data:image/png;base64,${buf.toString("base64")}`,
  );
  return logoDataUri;
}

/** Branded Open Graph card used by the site, services and blog posts. */
export async function renderOgImage({ title, kicker }: { title: string; kicker: string }) {
  const logo = await getLogo();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "white",
          background: "linear-gradient(125deg, #050c24 0%, #0c1c4a 55%, #065e8b 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -120,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(0,189,255,0.45) 0%, rgba(0,189,255,0) 70%)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={54} height={70} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: -0.5 }}>Devsoftic</span>
            <span style={{ fontSize: 15, letterSpacing: 6, color: "#69d7ff" }}>TECHNOLOGY</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
          <span style={{ fontSize: 24, color: "#69d7ff", fontWeight: 600, marginBottom: 18 }}>{kicker}</span>
          <span style={{ fontSize: title.length > 60 ? 54 : 64, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5 }}>
            {title}
          </span>
        </div>
        <span style={{ fontSize: 22, color: "#a6b3cf" }}>{siteConfig.url.replace("https://", "")}</span>
      </div>
    ),
    ogSize,
  );
}
