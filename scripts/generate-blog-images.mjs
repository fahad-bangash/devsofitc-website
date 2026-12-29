/**
 * Draws the picture for every blog article and saves it to public/blog/<slug>.webp.
 * Run: node scripts/generate-blog-images.mjs [slug]
 * To use a photo instead, replace the file with a 1600x900 image of the same name.
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const W = 1600;
const H = 900;
const C = { ink: "#0a1a3a", muted: "#7a88a6", line: "#d9e4f2", soft: "#edf4fc", sky: "#a6e7ff", cyan: "#00bdff", blue: "#0074ab", navy: "#14296a", deep: "#081335", white: "#ffffff", green: "#1fa35c", amber: "#f59e0b", coral: "#ef6351" };

const icons = {};
async function loadIcon(name) {
  icons[name] ??= (await import(`lucide-react/dist/esm/icons/${name}.mjs`)).__iconData.node;
}
const used = "calculator palette code-xml flask-conical life-buoy package puzzle file-text pencil tag clock search rocket globe user-round wrench shield-check refresh-cw bell smartphone feather atom layout-dashboard image layout-template shopping-cart store truck credit-card check files bot mail sparkles receipt message-circle database server cloud cloud-upload trending-down gauge lock users lightbulb chart-column arrow-right settings layers coins calendar contact map-pin".split(" ");
await Promise.all(used.map(loadIcon));

/* ---- drawing helpers ---- */
const icon = (name, x, y, s, color = C.ink, sw = 2) =>
  `<g transform="translate(${x} ${y}) scale(${s / 24})" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${icons[name]
    .map(([tag, a]) => `<${tag} ${Object.entries(a).filter(([k]) => k !== "key").map(([k, v]) => `${k}="${v}"`).join(" ")}/>`)
    .join("")}</g>`;
const rect = (x, y, w, h, r, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const card = (x, y, w, h, r = 28, fill = C.white) => rect(x, y, w, h, r, fill, 'filter="url(#shadow)"');
const bar = (x, y, w, fill = C.line, h = 16) => rect(x, y, w, h, h / 2, fill);
const text = (x, y, s, size = 30, fill = C.ink, anchor = "start", weight = 700) =>
  `<text x="${x}" y="${y}" font-family="Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;
/** Rounded tile with an icon, centred on (cx, cy). */
const badge = (name, cx, cy, s = 120, fill = C.blue, color = C.white) =>
  `${rect(cx - s / 2, cy - s / 2, s, s, s * 0.28, fill, 'filter="url(#shadow)"')}${icon(name, cx - s * 0.27, cy - s * 0.27, s * 0.54, color)}`;
const dot = (name, cx, cy, s = 56, fill = C.green) => `<circle cx="${cx}" cy="${cy}" r="${s / 2}" fill="${fill}"/>${icon(name, cx - s * 0.29, cy - s * 0.29, s * 0.58, C.white, 3)}`;
const path = (d, color = C.cyan, sw = 6, dash = "") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${dash && `stroke-dasharray="${dash}"`}/>`;
const windowFrame = (x, y, w, h, body = "") =>
  `${card(x, y, w, h, 26)}<path d="M${x} ${y + 64}V${y + 26}a26 26 0 0 1 26-26h${w - 52}a26 26 0 0 1 26 26v38z" fill="${C.soft}"/>${[C.coral, C.amber, C.green].map((c, i) => `<circle cx="${x + 36 + i * 30}" cy="${y + 32}" r="9" fill="${c}"/>`).join("")}${rect(x + 140, y + 18, w - 180, 28, 14, C.white)}${body}`;
const phone = (x, y, w, h, body = "", screen = C.white) =>
  `${card(x, y, w, h, 46, C.deep)}${rect(x + 12, y + 12, w - 24, h - 24, 36, screen)}${rect(x + w / 2 - 40, y + 26, 80, 22, 11, C.deep)}${body}`;
const doc = (x, y, w, h, body = "") => `${card(x, y, w, h, 24)}${body}`;
const checks = (x, y, w, n, gap = 74, done = n) =>
  Array.from({ length: n }, (_, i) => `${i < done ? dot("check", x + 22, y + i * gap, 44) : `<circle cx="${x + 22}" cy="${y + i * gap}" r="20" fill="none" stroke="${C.line}" stroke-width="5"/>`}${bar(x + 64, y + i * gap - 8, w * [1, 0.76, 0.9, 0.64, 0.84][i % 5])}`).join("");
const arrow = (x1, y, x2, color = C.cyan) => path(`M${x1} ${y}H${x2}M${x2 - 22} ${y - 20}l22 20-22 20`, color, 8);

const backgrounds = {
  navy: ["#081335", "#17347f", "#24c6ff", 0.22],
  light: ["#eaf6ff", "#c3e2fa", "#ffffff", 0.7],
  cyan: ["#0a4c86", "#12a5de", "#d3f3ff", 0.28],
};
const scene = (bg, body) => {
  const [a, b, glow, o] = backgrounds[bg];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
<radialGradient id="glow"><stop stop-color="${glow}" stop-opacity="${o}"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
<filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#061030" flood-opacity="0.24"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/><circle cx="1260" cy="180" r="620" fill="url(#glow)"/><circle cx="220" cy="820" r="460" fill="url(#glow)"/>${body}</svg>`;
};

/* ---- one scene per article ---- */
const shop = (x, y, w, awning) =>
  windowFrame(x, y, w, 470, `${Array.from({ length: 6 }, (_, i) => `<path d="M${x + 24 + (i * (w - 48)) / 6} ${y + 92}h${(w - 48) / 6}v44a${(w - 48) / 12} ${(w - 48) / 12} 0 0 1-${(w - 48) / 6} 0z" fill="${i % 2 ? C.white : awning}" stroke="${C.line}" stroke-width="2"/>`).join("")}${[0, 1].map((i) => `${rect(x + 28 + i * (w / 2 - 12), y + 200, w / 2 - 44, 130, 16, C.soft)}${icon(i ? "tag" : "package", x + 28 + i * (w / 2 - 12) + (w / 2 - 44) / 2 - 30, y + 235, 60, awning)}${bar(x + 28 + i * (w / 2 - 12), y + 350, w / 2 - 80, C.line, 14)}`).join("")}${rect(x + 28, y + 392, w - 56, 48, 24, awning)}`);

const gauge = (cx, label, value, pct) => {
  const a = Math.PI * (1 - pct);
  return `${card(cx - 200, 240, 400, 420, 36)}${path(`M${cx - 130} 470a130 130 0 0 1 260 0`, C.line, 30)}${path(`M${cx - 130} 470A130 130 0 0 1 ${cx + 130 * Math.cos(a)} ${470 - 130 * Math.sin(a)}`, C.green, 30)}${text(cx, 465, value, 50, C.ink, "middle", 800)}${text(cx, 570, label, 46, C.blue, "middle", 800)}${bar(cx - 80, 600, 160)}`;
};

const scenes = {
  "custom-software-development-cost": () =>
    scene("navy", `${card(330, 130, 720, 640, 34)}${text(390, 215, "Project estimate", 44)}${[["palette", "Design", 0.35, C.sky], ["code-xml", "Development", 0.95, C.blue], ["flask-conical", "Testing", 0.5, C.cyan], ["life-buoy", "Support", 0.28, C.navy]].map(([ic, t, v, c], i) => `${badge(ic, 430, 310 + i * 100, 66, C.soft, C.blue)}${text(490, 302 + i * 100, t, 28)}${bar(490, 320 + i * 100, 480, C.soft, 18)}${bar(490, 320 + i * 100, 480 * v, c, 18)}`).join("")}${rect(390, 690, 600, 4, 2, C.line)}${text(390, 740, "Total", 28)}${bar(860, 722, 130, C.navy, 22)}${badge("calculator", 1180, 330, 190, C.cyan, C.deep)}${badge("coins", 1240, 590, 150, C.white, C.blue)}`),
  "custom-software-vs-off-the-shelf": () =>
    scene("light", `${card(200, 190, 520, 520, 40)}${badge("package", 460, 390, 220, C.soft, C.blue)}${text(460, 610, "Ready-made", 44, C.ink, "middle")}${card(880, 190, 520, 520, 40, C.navy)}${rect(1010, 270, 120, 120, 22, C.cyan)}${rect(1150, 270, 120, 120, 22, C.sky)}${rect(1010, 410, 120, 120, 22, C.white)}${rect(1175, 392, 120, 120, 22, C.blue, 'transform="rotate(12 1235 452)" stroke="#a6e7ff" stroke-width="5"')}${text(1140, 610, "Made to fit", 44, C.white, "middle")}<circle cx="800" cy="450" r="62" fill="${C.cyan}"/>${text(800, 463, "or", 40, C.deep, "middle")}`),
  "how-to-write-software-requirements": () =>
    scene("cyan", `${doc(560, 90, 560, 740, `${text(620, 180, "Requirements", 44)}${bar(620, 212, 260, C.sky)}${checks(620, 310, 330, 6, 84, 4)}`)}${badge("pencil", 1190, 600, 180, C.navy)}${badge("users", 440, 300, 150, C.white, C.blue)}${badge("lightbulb", 400, 560, 130, C.amber)}`),
  "fixed-price-vs-time-and-materials": () =>
    scene("light", `${[[240, "Fixed price", "tag", C.blue], [880, "Time and materials", "clock", C.navy]].map(([x, t, ic, c]) => `${doc(x, 170, 480, 580, `${text(x + 50, 400, t, 40)}${checks(x + 50, 470, 260, 3, 78)}${rect(x + 50, 680, 180, 10, 5, c)}`)}${badge(ic, x + 125, 260, 150, c)}`).join("")}`),
  "how-long-does-it-take-to-build-an-app": () =>
    scene("navy", `${path("M210 470H1390", "#2c4a9a", 14)}${path("M210 470H1000", C.cyan, 14)}${[["search", "Discover"], ["palette", "Design"], ["code-xml", "Build"], ["flask-conical", "Test"], ["rocket", "Launch"]].map(([ic, t], i) => `${badge(ic, 230 + i * 285, 470, 170, i < 4 ? C.white : C.cyan, i < 4 ? C.blue : C.deep)}${text(230 + i * 285, 630, t, 38, C.white, "middle")}`).join("")}${card(620, 150, 360, 120, 30)}${icon("calendar", 655, 178, 64, C.blue)}${bar(745, 188, 190, C.sky, 18)}${bar(745, 222, 130, C.line, 18)}`),
  "outsourcing-software-development-guide": () =>
    scene("cyan", `${[[330, 230], [1270, 230], [250, 640], [1350, 640], [800, 130]].map(([x, y]) => path(`M800 450L${x} ${y}`, C.sky, 5, "4 16")).join("")}<circle cx="800" cy="450" r="190" fill="${C.white}" filter="url(#shadow)"/>${icon("globe", 690, 340, 220, C.blue, 1.4)}${[[330, 230, C.navy], [1270, 230, C.white], [250, 640, C.white], [1350, 640, C.navy], [800, 130, C.cyan]].map(([x, y, c]) => badge("user-round", x, y, 140, c, c === C.white ? C.blue : C.white)).join("")}${card(560, 700, 480, 110, 30)}${dot("check", 620, 755, 56)}${bar(670, 730, 300, C.sky, 18)}${bar(670, 764, 200, C.line, 18)}`),
  "software-maintenance-after-launch": () =>
    scene("light", windowFrame(400, 180, 800, 540, `${[150, 220, 180, 270, 240, 310].map((h, i) => rect(460 + i * 78, 660 - h, 48, h, 10, i === 5 ? C.cyan : C.sky)).join("")}${rect(960, 290, 190, 150, 20, C.soft)}${dot("check", 1055, 365, 80)}${bar(970, 490, 170)}${bar(970, 530, 120)}${bar(970, 570, 150)}`) + badge("wrench", 340, 300, 170, C.navy) + badge("shield-check", 1270, 270, 160, C.blue) + badge("refresh-cw", 1240, 660, 150, C.cyan, C.deep) + badge("bell", 370, 630, 130, C.amber)),
  "native-vs-cross-platform-apps": () => {
    const ui = (x, c) => `${rect(x + 32, 330, 176, 110, 18, c)}${bar(x + 32, 465, 150)}${bar(x + 32, 497, 110)}${rect(x + 32, 660, 176, 48, 24, C.navy)}${rect(x + 32, 540, 80, 90, 16, C.soft)}${rect(x + 128, 540, 80, 90, 16, C.soft)}`;
    return scene("navy", `${phone(170, 260, 240, 490, ui(170, C.amber))}${phone(460, 260, 240, 490, ui(460, C.green))}${badge("code-xml", 290, 150, 110, C.amber)}${badge("code-xml", 580, 150, 110, C.green)}${path("M800 150V760", "#3a5bb0", 4, "4 16")}${path("M1165 200L1020 270M1165 200L1310 270", C.cyan, 7)}${badge("code-xml", 1165, 150, 130, C.cyan, C.deep)}${phone(900, 260, 240, 490, ui(900, C.cyan))}${phone(1190, 260, 240, 490, ui(1190, C.cyan))}`);
  },
  "flutter-vs-react-native": () =>
    scene("light", `${path("M400 280C660 280 660 450 900 450", C.cyan, 12)}${path("M400 620C660 620 660 450 900 450", C.navy, 12)}${badge("feather", 340, 280, 220, C.cyan, C.deep)}${badge("atom", 340, 620, 220, C.navy)}${phone(900, 90, 350, 720, `${rect(936, 170, 278, 180, 24, C.blue)}${icon("image", 1030, 215, 90, C.sky)}${bar(936, 385, 220, C.ink, 20)}${bar(936, 422, 160)}${[0, 1, 2].map((i) => `${rect(936, 470 + i * 84, 278, 68, 18, C.soft)}${dot("check", 974, 504 + i * 84, 40, i === 1 ? C.navy : C.cyan)}${bar(1008, 496 + i * 84, 150)}`).join("")}`)}`),
  "website-vs-web-application": () =>
    scene("cyan", windowFrame(150, 150, 720, 500, `${rect(190, 250, 640, 160, 20, C.sky)}${icon("image", 465, 285, 90, C.blue)}${bar(190, 445, 420, C.ink, 22)}${bar(190, 490, 620)}${bar(190, 524, 560)}${rect(190, 570, 170, 48, 24, C.blue)}`) + windowFrame(730, 290, 720, 500, `${rect(730, 354, 150, 410, 0, C.navy)}${["layout-dashboard", "users", "calendar", "settings"].map((n, i) => icon(n, 780, 390 + i * 84, 48, i ? "#7f97d6" : C.cyan)).join("")}${[0, 1, 2].map((i) => `${rect(915 + i * 172, 390, 155, 100, 18, C.soft)}${bar(935 + i * 172, 415, 70, C.sky, 14)}${bar(935 + i * 172, 445, 100, C.ink, 18)}`).join("")}${path("M925 700L1030 620 1130 660 1240 570 1400 600", C.cyan, 10)}`)),
  "wordpress-vs-custom-website": () =>
    scene("navy", windowFrame(150, 200, 600, 500, `${rect(190, 300, 520, 110, 18, C.soft)}${[0, 1, 2].map((i) => rect(190 + i * 180, 435, 160, 130, 18, i === 1 ? C.sky : C.soft)).join("")}${bar(190, 600, 520)}${bar(190, 634, 380)}`) + badge("layout-template", 190, 200, 140, C.amber) + card(850, 200, 600, 500, 26, "#0d1f52") + [[0, 210, C.cyan], [40, 300, C.sky], [80, 240, C.amber], [80, 330, C.white], [40, 180, C.sky], [0, 120, C.cyan]].map(([o, w, c], i) => bar(910 + o, 300 + i * 58, w, c, 20)).join("") + badge("code-xml", 1420, 220, 140, C.cyan, C.deep)),
  "ui-ux-design-process": () =>
    scene("light", `${phone(210, 170, 300, 580, `${rect(242, 240, 236, 130, 14, "none", `stroke="${C.muted}" stroke-width="4" stroke-dasharray="10 10"`)}${[0, 1, 2].map((i) => rect(242, 400 + i * 74, 236, 54, 14, "none", `stroke="${C.muted}" stroke-width="4" stroke-dasharray="10 10"`)).join("")}`)}${arrow(545, 460, 615, C.blue)}${phone(650, 170, 300, 580, `${rect(682, 240, 236, 130, 20, C.sky)}${[0, 1, 2].map((i) => `${rect(682, 400 + i * 74, 236, 54, 16, C.soft)}${bar(700, 419 + i * 74, 130, C.line, 14)}`).join("")}`)}${arrow(985, 460, 1055, C.blue)}${phone(1090, 170, 300, 580, `${rect(1122, 240, 236, 130, 20, C.blue)}${text(1142, 290, "Good morning", 26, C.white)}${bar(1142, 316, 120, C.sky, 14)}${[C.cyan, C.amber, C.green].map((c, i) => `${rect(1122, 400 + i * 74, 236, 54, 16, C.soft)}<circle cx="1150" cy="${427 + i * 74}" r="15" fill="${c}"/>${bar(1178, 419 + i * 74, 130, C.ink, 14)}`).join("")}${rect(1122, 640, 236, 54, 27, C.navy)}`)}${badge("pencil", 230, 720, 110, C.amber)}${badge("palette", 670, 720, 110, C.cyan, C.deep)}${badge("check", 1370, 720, 110, C.green)}`),
  "shopify-vs-woocommerce": () => scene("cyan", shop(110, 200, 430, C.green) + shop(585, 160, 430, C.navy) + shop(1060, 200, 430, C.cyan) + badge("store", 800, 720, 140, C.amber)),
  "reduce-cart-abandonment": () =>
    scene("light", `${badge("shopping-cart", 270, 450, 240, C.navy)}${arrow(420, 450, 500, C.blue)}${card(540, 180, 520, 540, 36)}${[["map-pin", "Delivery"], ["credit-card", "Payment"], ["receipt", "Confirm"]].map(([ic, t], i) => `${badge(ic, 620, 275 + i * 120, 76, C.soft, C.blue)}${text(680, 285 + i * 120, t, 34)}${dot("check", 990, 275 + i * 120, 48)}`).join("")}${rect(590, 610, 420, 72, 36, C.blue)}${text(800, 657, "Pay now", 32, C.white, "middle")}${arrow(1100, 450, 1180, C.blue)}${badge("truck", 1330, 450, 240, C.cyan, C.deep)}`),
  "what-is-rag": () =>
    scene("navy", `${[60, 30, 0].map((o, i) => doc(150 + o, 230 + o, 300, 380, i === 2 ? checks(180, 300, 150, 4, 78) : "")).join("")}${path("M540 450H1000", C.cyan, 8, "4 18")}${badge("search", 690, 450, 170, C.cyan, C.deep)}${windowFrame(900, 180, 560, 540, `${rect(1090, 280, 330, 80, 28, C.blue)}${bar(1120, 312, 260, C.sky)}${rect(940, 395, 390, 190, 28, C.soft)}${bar(970, 430, 320, C.ink)}${bar(970, 466, 280)}${bar(970, 502, 300)}${rect(970, 536, 150, 32, 16, C.sky)}${icon("file-text", 982, 540, 24, C.blue)}${bar(1014, 547, 84, C.blue, 10)}${rect(940, 630, 480, 56, 28, C.soft)}`)}${badge("bot", 910, 200, 120, C.cyan, C.deep)}`),
  "business-tasks-to-automate-with-ai": () =>
    scene("cyan", `${path("M330 260C560 260 560 450 720 450M330 640C560 640 560 450 720 450M880 450C1040 450 1040 220 1240 220M880 450H1240M880 450C1040 450 1040 680 1240 680", C.sky, 8)}${badge("mail", 300, 260, 170, C.white, C.blue)}${badge("receipt", 300, 640, 170, C.white, C.blue)}${badge("sparkles", 800, 450, 260, C.navy, C.sky)}${badge("database", 1300, 220, 150, C.white, C.blue)}${badge("message-circle", 1300, 450, 150, C.white, C.blue)}${badge("bell", 1300, 680, 150, C.white, C.blue)}${[220, 450, 680].map((y) => dot("check", 1375, y - 65, 52)).join("")}`),
  "what-is-api-integration": () => {
    const n = [["shopping-cart", 330, 210], ["contact", 260, 620], ["receipt", 800, 135], ["truck", 1270, 210], ["credit-card", 1340, 620], ["database", 800, 765]];
    return scene("light", `${n.map(([, x, y]) => path(`M800 450L${x} ${y}`, C.blue, 6)).join("")}${n.map(([ic, x, y], i) => badge(ic, x, y, 160, i % 2 ? C.navy : C.white, i % 2 ? C.white : C.blue)).join("")}<circle cx="800" cy="450" r="150" fill="${C.cyan}" filter="url(#shadow)"/>${text(800, 480, "API", 92, C.deep, "middle", 800)}`);
  },
  "cloud-migration-checklist": () =>
    scene("navy", `${[0, 1, 2].map((i) => `${card(160, 260 + i * 140, 380, 115, 24)}${icon("server", 190, 287 + i * 140, 60, C.blue)}${bar(275, 298 + i * 140, 150, C.sky)}${bar(275, 328 + i * 140, 100)}<circle cx="495" cy="${317 + i * 140}" r="12" fill="${C.green}"/>`).join("")}${path("M590 460C700 460 700 380 800 380", C.cyan, 8, "4 18")}${icon("cloud", 760, 90, 560, C.sky, 1.1)}${badge("cloud-upload", 1040, 400, 170, C.cyan, C.deep)}${doc(1050, 480, 400, 320, checks(1090, 550, 230, 3, 88, 2))}`),
  "reduce-cloud-costs": () =>
    scene("cyan", windowFrame(300, 160, 920, 560, `${text(360, 295, "Monthly cloud bill", 36)}${[330, 290, 300, 230, 180, 130].map((h, i) => rect(370 + i * 130, 670 - h, 84, h, 14, i > 3 ? C.green : C.sky)).join("")}${path("M400 335L560 372 690 362 800 430 930 482 1080 525M1040 530l40-5-14-38", C.navy, 9)}`) + badge("cloud", 1270, 250, 190, C.navy) + badge("coins", 1250, 610, 150, C.amber)),
  "improve-core-web-vitals": () => scene("navy", gauge(330, "LCP", "2.1 s", 0.82) + gauge(800, "INP", "140 ms", 0.86) + gauge(1270, "CLS", "0.04", 0.9)),
  "website-security-checklist": () =>
    scene("light", windowFrame(230, 180, 820, 540, `${rect(280, 290, 340, 200, 22, C.soft)}${icon("lock", 395, 330, 110, C.blue)}${checks(670, 310, 250, 4, 92)}${bar(280, 530, 340)}${bar(280, 566, 260)}${rect(280, 620, 180, 52, 26, C.navy)}`) + `<path d="M1210 250l190 70v150c0 130-86 210-190 250-104-40-190-120-190-250V320z" fill="${C.blue}" stroke="${C.white}" stroke-width="14" stroke-linejoin="round" filter="url(#shadow)"/>${path("M1125 480l60 62 115-128", C.white, 30)}`),
  "how-to-choose-a-software-development-company": () =>
    scene("navy", `${[190, 610, 1030].map((x, i) => { const on = i === 1; const y = on ? 150 : 210; return `${card(x, y, 380, on ? 600 : 480, 34)}<circle cx="${x + 190}" cy="${y + 120}" r="66" fill="${on ? C.cyan : C.soft}"/>${icon("users", x + 152, y + 82, 76, on ? C.deep : C.blue)}${bar(x + 110, y + 210, 160, C.ink, 20)}${checks(x + 50, y + 290, 200, on ? 4 : 3, 68, on ? 4 : i ? 1 : 2)}`; }).join("")}${dot("check", 975, 165, 100)}`),
  "ai-chatbots-for-business-practical-guide": () =>
    scene("light", `${phone(610, 80, 380, 740, `${rect(650, 180, 240, 80, 26, C.white)}${bar(674, 200, 170, C.ink)}${bar(674, 228, 120)}${rect(730, 290, 220, 70, 26, C.blue)}${bar(754, 317, 160, C.sky)}${rect(650, 390, 270, 130, 26, C.white)}${bar(674, 416, 210, C.ink)}${bar(674, 446, 180)}${bar(674, 476, 200)}${rect(770, 550, 180, 70, 26, C.blue)}${bar(794, 577, 120, C.sky)}${rect(644, 720, 312, 58, 29, C.white)}`, "#dcebfb")}${badge("bot", 390, 330, 260, C.navy, C.sky)}${badge("clock", 1190, 280, 150, C.white, C.blue)}${badge("calendar", 1290, 500, 170, C.cyan, C.deep)}${badge("message-circle", 400, 630, 150, C.white, C.blue)}`),
  "saas-mvp-development-roadmap": () =>
    scene("cyan", `${[["lightbulb", "Idea", 200, C.amber], ["layers", "MVP", 330, C.white], ["users", "Customers", 460, C.sky], ["rocket", "Growth", 590, C.cyan]].map(([ic, t, h, c], i) => `${rect(200 + i * 310, 820 - h, 280, h + 100, 28, i % 2 ? "#0c2f6b" : C.navy, 'filter="url(#shadow)"')}${text(340 + i * 310, 790, t, 38, C.white, "middle")}${badge(ic, 340 + i * 310, 815 - h, 150, c, c === C.amber ? C.white : C.navy)}`).join("")}`),
  "technical-seo-checklist-for-business-websites": () =>
    scene("light", windowFrame(220, 150, 780, 600, `${rect(270, 250, 680, 68, 34, C.white, `stroke="${C.line}" stroke-width="4"`)}${icon("search", 294, 266, 36, C.blue)}${bar(350, 276, 300, C.ink)}${[0, 1, 2].map((i) => `${i ? "" : rect(255, 345, 710, 118, 20, "#e2f5ff")}${bar(280, 368 + i * 128, 380 - i * 40, i ? C.muted : C.blue, 22)}${bar(280, 404 + i * 128, 620)}${bar(280, 432 + i * 128, 500)}`).join("")}`) + doc(1060, 260, 360, 420, checks(1095, 335, 210, 4, 90)) + badge("gauge", 1060, 240, 140, C.navy)),
};

await mkdir("public/blog", { recursive: true });
const only = process.argv[2];
await Promise.all(
  Object.entries(scenes)
    .filter(([slug]) => !only || slug === only)
    .map(([slug, draw]) => sharp(Buffer.from(draw())).webp({ quality: 88 }).toFile(`public/blog/${slug}.webp`)),
);
console.log(`Saved ${only ?? Object.keys(scenes).length + " pictures"}`);
