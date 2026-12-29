"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { processSteps } from "@/content/company";
import { ProcessVisual } from "@/components/visuals/process-visual";
import { cn } from "@/lib/utils";

/**
 * Scroll story: as each stage passes the middle of the screen, the drawing
 * beside it moves from questions, to a schedule, to a wireframe, to a live app.
 */
export function ProcessStory() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.55", "end 0.55"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.001 });

  return (
    <div className="mt-12 grid gap-16 lg:mt-6 lg:grid-cols-2">
      <ol ref={list} className="relative">
        <span aria-hidden className="absolute top-0 bottom-0 left-5 w-0.5 -translate-x-1/2 bg-line-2" />
        <motion.span
          aria-hidden
          style={{ scaleY }}
          className="absolute top-0 bottom-0 left-5 -ml-px w-0.5 origin-top bg-brand-600"
        />
        {processSteps.map(({ title, text }, i) => (
          <motion.li
            key={title}
            onViewportEnter={() => setActive(i)}
            viewport={{ margin: "-50% 0px -50% 0px" }}
            className="relative flex gap-6 py-6 lg:min-h-[46vh] lg:items-center lg:gap-8"
          >
            <span
              aria-hidden
              className={cn(
                "relative grid size-10 shrink-0 place-items-center rounded-full font-display font-bold transition-colors duration-500",
                i <= active ? "bg-brand-700 text-white" : "bg-canvas text-muted ring-2 ring-line-2 ring-inset",
              )}
            >
              {i + 1}
            </span>
            <div className="pt-1 lg:pt-0">
              <h3 className="text-2xl font-bold text-ink lg:text-[2rem] lg:leading-tight">{title}</h3>
              <p className="mt-2 max-w-md text-lg leading-relaxed text-muted">{text}</p>
            </div>
          </motion.li>
        ))}
      </ol>

      <div className="hidden lg:block">
        <div className="sticky top-[calc(50vh-15rem)] h-[32rem]">
          <ProcessVisual stage={active} />
        </div>
      </div>
    </div>
  );
}
