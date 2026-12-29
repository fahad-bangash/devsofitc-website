"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";

/**
 * Blueprint grid that lights up around the pointer. Drop it into any
 * `relative` dark section; it listens to its parent and never blocks clicks.
 */
export function BlueprintGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const strength = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 140, damping: 24 });
  const sy = useSpring(y, { stiffness: 140, damping: 24 });
  const opacity = useSpring(strength, { stiffness: 90, damping: 22 });
  const maskImage = useMotionTemplate`radial-gradient(340px circle at ${sx}px ${sy}px, black, transparent)`;

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = parent.getBoundingClientRect();
      const nx = e.clientX - box.left;
      const ny = e.clientY - box.top;
      if (strength.get() === 0) {
        sx.jump(nx);
        sy.jump(ny);
      }
      x.set(nx);
      y.set(ny);
      strength.set(1);
    };
    const onLeave = () => strength.set(0);
    parent.addEventListener("pointermove", onMove);
    parent.addEventListener("pointerleave", onLeave);
    return () => {
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, [x, y, sx, sy, strength]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-grid-dark" />
      <motion.div
        className="absolute inset-0 bg-grid-glow"
        style={{ opacity, maskImage, WebkitMaskImage: maskImage }}
      />
    </div>
  );
}
