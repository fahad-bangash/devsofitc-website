import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f5f9fe",
    theme_color: "#0c1c4a",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: siteConfig.logo.square, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
