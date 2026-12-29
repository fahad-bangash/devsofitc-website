"use client";

import { useId } from "react";
import { motion, type TargetAndTransition } from "motion/react";

/*
 * Four blocks persist through all six stages, so the visitor watches the same
 * thing change: notes → schedule → wireframe → iPhone app → checked app → live app.
 */
type Frame = { x: number; y: number; w: number; h: number; r?: number; rx?: number };

const app: Frame[] = [
  { x: 182, y: 98, w: 196, h: 112, rx: 24 },
  { x: 182, y: 220, w: 196, h: 64, rx: 20 },
  { x: 182, y: 294, w: 196, h: 64, rx: 20 },
  { x: 182, y: 370, w: 196, h: 48, rx: 24 },
];
const notes: Frame[] = [
  { x: 48, y: 56, w: 226, h: 112, r: -5 },
  { x: 300, y: 96, w: 214, h: 112, r: 4 },
  { x: 74, y: 262, w: 214, h: 112, r: 3 },
  { x: 306, y: 308, w: 206, h: 112, r: -4 },
];
const plan: Frame[] = [
  { x: 48, y: 112, w: 150, h: 58 },
  { x: 136, y: 196, w: 176, h: 58 },
  { x: 250, y: 280, w: 200, h: 58 },
  { x: 424, y: 364, w: 92, h: 58 },
];

const noteText = [
  ["Who will use it,", "and where?"],
  ["What slows", "you down today?"],
  ["Which systems", "must it talk to?"],
  ["What does", "success look like?"],
];
const planText = ["Scope", "Design", "Build", "Launch"];

const noteFill = ["#a6e7ff", "#ffffff", "#d3f3ff", "#69d7ff"];
const planFill = ["#a6e7ff", "#69d7ff", "#24c6ff", "#ffffff"];
const appFill = ["#0074ab", "#ffffff", "#ffffff", "#14296a"];

// Tween, not spring: fast scrolling interrupts this often, and inherited velocity makes sizes overshoot.
const move = { duration: 0.75, ease: [0.65, 0, 0.2, 1] } as const;
const fade = (on: boolean, delay = 0): TargetAndTransition => ({
  opacity: on ? 1 : 0,
  transition: { duration: on ? 0.45 : 0.15, delay: on ? delay : 0 },
});

export function ProcessVisual({ stage }: { stage: number }) {
  const frames = stage === 0 ? notes : stage === 1 ? plan : app;
  const wire = stage === 2;
  const built = stage >= 3;
  const live = stage === 5;
  const id = useId();

  return (
    <div aria-hidden className="relative h-full overflow-hidden rounded-3xl bg-navy-900">
      <div className="absolute inset-0 bg-grid-dark" />
      <svg viewBox="0 0 560 512" className="relative h-full w-full" fontFamily="inherit">
        <defs>
          <linearGradient id={`${id}-frame`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#eef3f8" />
            <stop offset="0.25" stopColor="#8d9bb0" />
            <stop offset="0.5" stopColor="#dbe3ec" />
            <stop offset="0.75" stopColor="#7b8aa1" />
            <stop offset="1" stopColor="#c9d3df" />
          </linearGradient>
          <linearGradient id={`${id}-screen`} x1="0" x2="0.4" y1="0" y2="1">
            <stop offset="0" stopColor="#c4eeff" />
            <stop offset="0.45" stopColor="#edf4fc" />
            <stop offset="1" stopColor="#dbe9fb" />
          </linearGradient>
          <linearGradient id={`${id}-card`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#14296a" />
            <stop offset="0.6" stopColor="#0074ab" />
            <stop offset="1" stopColor="#0096d6" />
          </linearGradient>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0" stopColor="#00bdff" stopOpacity="0.4" />
            <stop offset="1" stopColor="#00bdff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Schedule ruler */}
        <motion.g initial={false} animate={fade(stage === 1, 0.25)} stroke="#69d7ff" strokeOpacity="0.4">
          {[48, 165, 282, 399, 516].map((x) => (
            <path key={x} d={`M${x} 76V440`} strokeDasharray="4 6" />
          ))}
        </motion.g>

        {/* Wireframe outline of the phone */}
        <motion.g initial={false} animate={fade(wire)} fill="none" stroke="#69d7ff" strokeWidth="2">
          <rect x="161" y="9" width="238" height="494" rx="44" />
          <rect x="243" y="27" width="74" height="21" rx="10.5" />
          <rect x="182" y="430" width="196" height="44" rx="22" strokeDasharray="6 6" />
        </motion.g>

        {/* iPhone: metal frame, side buttons, bezel and screen */}
        <motion.g initial={false} animate={fade(built)}>
          <ellipse cx="280" cy="256" rx="270" ry="250" fill={`url(#${id}-glow)`} />
          <g fill="#8d9bb0">
            <rect x="157" y="98" width="6" height="22" rx="2" />
            <rect x="157" y="138" width="6" height="40" rx="2" />
            <rect x="157" y="188" width="6" height="40" rx="2" />
            <rect x="397" y="150" width="6" height="62" rx="2" />
          </g>
          <rect x="160" y="8" width="240" height="496" rx="46" fill={`url(#${id}-frame)`} />
          <rect x="163" y="11" width="234" height="490" rx="43" fill="#05070d" />
          <rect x="170" y="18" width="220" height="476" rx="36" fill={`url(#${id}-screen)`} />
        </motion.g>

        {/* Status bar and screen title; they step aside when the Dynamic Island opens */}
        <motion.g initial={false} animate={fade(built && !live, 0.2)} fill="#0a1a3a">
          <text x="194" y="42" fontSize="13" fontWeight="700">9:41</text>
          <rect x="330" y="37" width="2.6" height="4" rx="1" />
          <rect x="334" y="35" width="2.6" height="6" rx="1" />
          <rect x="338" y="33" width="2.6" height="8" rx="1" />
          <rect x="342" y="31" width="2.6" height="10" rx="1" />
          <rect x="350.5" y="31.5" width="19" height="9.5" rx="3" fill="none" stroke="#0a1a3a" strokeOpacity="0.5" />
          <rect x="352" y="33" width="14" height="6.5" rx="1.8" />
          <rect x="371" y="34.5" width="1.6" height="3.6" rx="0.8" fillOpacity="0.5" />
          <text x="186" y="84" fontSize="24" fontWeight="750" letterSpacing="-0.6">Visits</text>
          <circle cx="364" cy="76" r="13" fill="#ffffff" />
          <path d="M364 70.5v11M358.5 76h11" stroke="#0074ab" strokeWidth="2.2" strokeLinecap="round" />
        </motion.g>

        {frames.map((f, i) => (
          <motion.rect
            key={i}
            strokeWidth="2"
            strokeDasharray={wire ? "6 6" : undefined}
            initial={false}
            animate={{
              attrX: f.x,
              attrY: f.y,
              rx: f.rx ?? 14,
              width: f.w,
              height: f.h,
              rotate: f.r ?? 0,
              fill: stage === 0 ? noteFill[i] : stage === 1 ? planFill[i] : wire ? "rgba(105,215,255,0.08)" : appFill[i],
              stroke: wire ? "#69d7ff" : "rgba(105,215,255,0)",
            }}
            transition={{ default: { ...move, delay: i * 0.05 }, fill: { duration: 0.4 }, stroke: { duration: 0.3 } }}
          />
        ))}

        {/* Stage 1: questions */}
        <motion.g initial={false} animate={fade(stage === 0, 0.25)} fill="#0a1a3a" fontSize="20" fontWeight="600">
          {notes.map((n, i) => (
            <g key={i} transform={`rotate(${n.r} ${n.x + n.w / 2} ${n.y + n.h / 2})`}>
              <text x={n.x + 22} y={n.y + 50}>{noteText[i][0]}</text>
              <text x={n.x + 22} y={n.y + 76}>{noteText[i][1]}</text>
            </g>
          ))}
        </motion.g>

        {/* Stage 2: schedule */}
        <motion.g initial={false} animate={fade(stage === 1, 0.3)} fill="#0a1a3a" fontSize="19" fontWeight="650">
          {plan.map((p, i) => (
            <text key={i} x={p.x + 16} y={p.y + 36}>{planText[i]}</text>
          ))}
        </motion.g>

        {/* Stage 3: wireframe annotations */}
        <motion.g initial={false} animate={fade(wire, 0.35)} fill="#a6e7ff" fontSize="17" fontWeight="500">
          <text x="280" y="160" textAnchor="middle">Next visit</text>
          <text x="280" y="258" textAnchor="middle">Reminders</text>
          <text x="280" y="332" textAnchor="middle">Past visits</text>
          <text x="280" y="400" textAnchor="middle">Main action</text>
          <text x="280" y="458" textAnchor="middle">Menu</text>
        </motion.g>

        {/* Stage 4+: the built app */}
        <motion.g initial={false} animate={fade(built, 0.45)} fontSize="13">
          <rect x="182" y="98" width="196" height="112" rx="24" fill={`url(#${id}-card)`} />
          <text x="198" y="125" fill="#d3f3ff">Your next visit</text>
          <text x="198" y="153" fill="#fff" fontSize="21" fontWeight="700" letterSpacing="-0.4">Tuesday, 10:30</text>
          <rect x="198" y="170" width="118" height="26" rx="13" fill="#fff" fillOpacity="0.18" />
          <text x="257" y="187.5" fill="#fff" textAnchor="middle" fontWeight="600">Get directions</text>

          <rect x="192" y="235" width="34" height="34" rx="10" fill="#ff9f0a" />
          <path d="M203 256v-5a6 6 0 0 1 12 0v5l2 2.5h-16zM207 261.5h4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="236" y="248" fill="#0a1a3a" fontSize="14" fontWeight="700">Reminder</text>
          <text x="236" y="266" fill="#56637f">Day before, 9:00</text>

          <rect x="192" y="309" width="34" height="34" rx="10" fill="#34a853" />
          <path d="M203 317h12v18h-12zM206.5 323h5M206.5 328h5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="236" y="322" fill="#0a1a3a" fontSize="14" fontWeight="700">Last visit</text>
          <text x="236" y="340" fill="#56637f">See your notes</text>
          <path d="M361 247l5 5-5 5M361 321l5 5-5 5" fill="none" stroke="#9aa6bb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          <text x="280" y="399.5" fill="#fff" fontSize="15" textAnchor="middle" fontWeight="700">Book a visit</text>

          {/* Floating glass tab bar */}
          <rect x="182.5" y="430.5" width="195" height="43" rx="21.5" fill="#fff" fillOpacity="0.72" stroke="#fff" />
          <rect x="187" y="435" width="50" height="34" rx="17" fill="#0074ab" fillOpacity="0.14" />
          <g fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#56637f">
            <path d="M204 451l8-7 8 7v9h-16z" stroke="#0074ab" />
            <path d="M250 446h16v14h-16zM250 451h16M254 443v4M262 443v4" />
            <path d="M296 445h16v11h-9l-4 4v-4h-3z" />
            <circle cx="349" cy="447.5" r="3.5" />
            <path d="M342 460a7 6 0 0 1 14 0" />
          </g>
          <rect x="240" y="483" width="80" height="4" rx="2" fill="#0a1a3a" />
        </motion.g>

        {/* Stage 5: checks */}
        {[
          { x: 48, y: 104, label: "Speed" },
          { x: 412, y: 236, label: "Security" },
          { x: 0, y: 352, label: "Accessibility" },
        ].map((c, i) => {
          const w = c.label.length * 7.2 + 62;
          return (
            <motion.g
              key={c.label}
              initial={false}
              animate={{ opacity: stage === 4 ? 1 : 0, scale: stage === 4 ? 1 : 0.7 }}
              transition={{ type: "spring", stiffness: 300, damping: 20, delay: stage === 4 ? 0.15 + i * 0.16 : 0 }}
            >
              <rect x={c.x} y={c.y} width={w} height="40" rx="20" fill="#d5f5e3" />
              <motion.path
                d={`M${c.x + 15} ${c.y + 21}l5 5 9-10`}
                fill="none"
                stroke="#14613a"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={{ pathLength: stage === 4 ? 1 : 0 }}
                transition={{ duration: 0.35, delay: stage === 4 ? 0.35 + i * 0.16 : 0 }}
              />
              <text x={c.x + 38} y={c.y + 25} fontSize="15" fontWeight="650" fill="#14613a">{c.label}</text>
            </motion.g>
          );
        })}

        {/* Dynamic Island: opens with the launch message on the last stage */}
        <motion.rect
          fill="#05070d"
          initial={false}
          animate={{
            opacity: built ? 1 : 0,
            attrX: live ? 178 : 243,
            attrY: live ? 26 : 27,
            width: live ? 204 : 74,
            height: live ? 60 : 21,
            rx: live ? 30 : 10.5,
          }}
          transition={{ default: { duration: 0.6, ease: [0.3, 1.25, 0.4, 1] }, opacity: { duration: 0.3 } }}
        />
        <motion.g initial={false} animate={fade(live, 0.35)}>
          <circle cx="208" cy="56" r="17" fill="#30d158" />
          <path d="M200.5 56.500l5 5 10-11" fill="none" stroke="#05070d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="236" y="52" fontSize="15" fontWeight="700" fill="#fff">Your app is live</text>
          <text x="236" y="70" fontSize="13" fill="#b8c2d6">Ready to download</text>
        </motion.g>
      </svg>
    </div>
  );
}
