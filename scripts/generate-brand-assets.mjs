// Regenerates logo, favicon and app icons from assets/logo-source.png.
// Run with: node scripts/generate-brand-assets.mjs
import sharp from "sharp";

const SRC = "assets/logo-source.png";
const trimmed = await sharp(SRC).trim().png().toBuffer();
const meta = await sharp(trimmed).metadata();
console.log("Trimmed logo:", meta.width, "x", meta.height);

// Header / footer logo mark (proportions preserved).
await sharp(trimmed).resize({ height: 256 }).png({ compressionLevel: 9 }).toFile("public/brand/devsoftic-mark.png");

// Square icon with transparent padding for favicons.
async function squareIcon(size, padRatio, background) {
  const inner = Math.round(size * (1 - padRatio * 2));
  const mark = await sharp(trimmed).resize({ width: inner, height: inner, fit: "inside" }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: mark, gravity: "center" }])
    .png({ compressionLevel: 9 });
}
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
await (await squareIcon(512, 0.06, clear)).toFile("src/app/icon.png");
await (await squareIcon(180, 0.14, { r: 255, g: 255, b: 255, alpha: 1 })).toFile("src/app/apple-icon.png");
await (await squareIcon(512, 0.16, { r: 255, g: 255, b: 255, alpha: 1 })).toFile("public/brand/devsoftic-icon-512.png");
console.log("Brand assets written.");
