"use client";

import { motion } from "motion/react";
import { Fragment } from "react";

const mask = "inline-block overflow-clip pt-[0.08em] pb-[0.18em] -mt-[0.08em] -mb-[0.18em] align-bottom";

/** Page-title entrance. CSS only, so it plays before JavaScript loads. */
export function TitleWords({ text, delay = 0 }: { text: string; delay?: number }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      <span className={mask}>
        <span className="inline-block animate-word" style={{ animationDelay: `${delay + i * 45}ms` }}>
          {word}
        </span>
      </span>{" "}
    </Fragment>
  ));
}

/** Section-heading entrance: each word rises out of its own baseline, once, in view. */
export function HeadingWords({ text }: { text: string }) {
  return (
    <motion.span
      className="inline"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ staggerChildren: 0.035 }}
      variants={{ hidden: {}, shown: {} }}
    >
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className={mask}>
            <motion.span
              data-reveal
              className="inline-block"
              variants={{ hidden: { y: "108%" }, shown: { y: "0%" } }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          </span>{" "}
        </Fragment>
      ))}
    </motion.span>
  );
}
