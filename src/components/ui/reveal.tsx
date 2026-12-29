"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
  delay?: number;
  y?: number;
};

/** Brings content in once as it scrolls into view. Respects reduced motion via MotionConfig. */
export function Reveal({ children, delay = 0, y = 20, ...props }: RevealProps) {
  return (
    <motion.div
      data-reveal
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** List whose items appear strictly one after another once it scrolls into view. */
export function SequenceList({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.ul
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.035 } } }}
    >
      {children}
    </motion.ul>
  );
}

export function SequenceItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.li
      data-reveal
      className={className}
      variants={{ hidden: { opacity: 0, y: 12, scale: 0.9 }, shown: { opacity: 1, y: 0, scale: 1 } }}
      transition={{ type: "spring", stiffness: 170, damping: 19 }}
    >
      {children}
    </motion.li>
  );
}
