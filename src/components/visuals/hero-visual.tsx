"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Bot, CheckCircle2, CloudCheck, GitPullRequest, PenTool, Rocket, ShoppingBag, Smartphone } from "lucide-react";
import { siteConfig } from "@/config/site";

/**
 * Original hero illustration: a node network echoing the mesh in the Devsoftic
 * logo, orbiting the logo mark, with floating "product UI" chips.
 * The chips are illustrative interface elements, not performance claims.
 */
const nodes: [number, number][] = [
  [60, 120], [150, 60], [250, 110], [330, 50], [420, 120], [480, 220],
  [440, 330], [470, 430], [380, 480], [270, 450], [170, 490], [80, 420],
  [40, 300], [130, 230], [360, 250], [210, 330], [330, 380], [140, 360],
];
const edges: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11],
  [11, 12], [12, 0], [0, 13], [13, 2], [2, 14], [14, 4], [14, 5], [13, 12], [13, 15], [15, 9],
  [14, 16], [16, 6], [16, 8], [15, 17], [17, 11], [17, 10], [1, 13], [15, 16], [12, 17],
];

// Four rows a side, kept above or below the middle so the logo is never covered.
const chips = [
  { icon: GitPullRequest, title: "Code review", sub: "Approved · tests passing", pos: "right-[4%] top-0", delay: 0.5 },
  { icon: Bot, title: "AI assistant", sub: "Answering customer questions", pos: "left-0 top-[9%]", delay: 0.6 },
  { icon: Smartphone, title: "Mobile app", sub: "Ready on iOS and Android", pos: "right-0 top-[19%] xl:-right-8", delay: 0.7 },
  { icon: PenTool, title: "Design review", sub: "Prototype approved", pos: "left-0 top-[28%] xl:-left-6", delay: 0.8 },
  { icon: ShoppingBag, title: "New order", sub: "Payment received", pos: "right-0 top-[62%] xl:-right-6", delay: 0.9 },
  { icon: CloudCheck, title: "Cloud backup", sub: "Completed overnight", pos: "left-0 top-[67%] xl:-left-6", delay: 1 },
  { icon: Rocket, title: "Release shipped", sub: "Deployed to production", pos: "right-0 top-[80%] xl:-right-4", delay: 1.1 },
  { icon: CheckCircle2, title: "QA checklist", sub: "Accessibility · performance", pos: "left-[2%] top-[88%]", delay: 1.2 },
];

export function HeroVisual() {
  const { mark, markWidth, markHeight } = siteConfig.logo;
  return (
    <div className="@container relative mx-auto aspect-square w-full max-w-[540px]" aria-hidden>
      {/* Glow */}
      <div className="absolute inset-[12%] rounded-full bg-brand-400/25 blur-3xl" />

      {/* Network mesh */}
      <svg viewBox="0 0 520 540" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="hv-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0074ab" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#00bdff" stopOpacity="0.25" />
          </linearGradient>
          <radialGradient id="hv-node">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#bdeeff" />
          </radialGradient>
        </defs>
        <g stroke="url(#hv-line)" strokeWidth="1.2">
          {edges.map(([a, b], i) => (
            <motion.line
              key={i}
              x1={nodes[a][0]}
              y1={nodes[a][1]}
              x2={nodes[b][0]}
              y2={nodes[b][1]}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2 + i * 0.03, ease: "easeOut" }}
            />
          ))}
        </g>
        {nodes.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 5 : 3.5}
            fill="url(#hv-node)"
            stroke="#0096d6"
            strokeWidth="1.5"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4 + i * 0.04, type: "spring", stiffness: 260, damping: 18 }}
          />
        ))}
      </svg>

      {/* Orbit rings */}
      <div className="absolute inset-[22%] rounded-full border border-dashed border-brand-600/25 animate-spin-slow" />
      <div className="absolute inset-[30%] rounded-full bg-white/70 shadow-lift ring-1 ring-white backdrop-blur-sm" />
      <div className="absolute inset-[30%] rounded-full ring-2 ring-brand-400/40 animate-pulse-ring" />

      {/* Logo core */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-[30%] flex items-center justify-center"
      >
        <Image src={mark} alt="" width={markWidth} height={markHeight} priority className="h-[52%] w-auto drop-shadow-[0_14px_24px_rgb(0_150_214/0.35)]" />
      </motion.div>

      {/* Floating UI chips */}
      {chips.map(({ icon: Icon, title, sub, pos, delay }, i) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute ${pos}`}
        >
          <div
            className="flex items-center gap-2 rounded-xl bg-white/90 py-1.5 pr-3 pl-1.5 @lg:gap-3 @lg:rounded-2xl @lg:py-2.5 @lg:pr-4 @lg:pl-2.5 shadow-lift ring-1 ring-line backdrop-blur animate-float"
            style={{ animationDelay: `${i * 1.4}s` }}
          >
            <span className="grid size-7 place-items-center rounded-lg @lg:size-9 @lg:rounded-xl bg-brand-gradient text-white">
              <Icon className="size-3.5 @lg:size-4.5" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs font-semibold @lg:text-[0.8rem] text-ink">{title}</span>
              <span className="hidden text-[0.7rem] text-muted @lg:block">{sub}</span>
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
