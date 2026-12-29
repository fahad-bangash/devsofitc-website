"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { CircleCheck, X } from "lucide-react";

type ToastProps = {
  open: boolean;
  title: string;
  text: string;
  onClose: () => void;
  /** Milliseconds on screen; the timer waits while the pointer is over the toast. */
  duration?: number;
};

/** Short success message in the corner of the screen. Render it only after a user action. */
export function Toast({ open, title, text, onClose, duration = 6000 }: ToastProps) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!open || paused) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [open, paused, duration, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: -24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          className="fixed inset-x-4 top-24 z-[60] flex items-start gap-3 rounded-2xl bg-white p-4 shadow-lift ring-1 ring-line-2 sm:left-auto sm:right-6 sm:w-96"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600">
            <CircleCheck aria-hidden className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-ink">{title}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-muted">{text}</p>
          </div>
          <button
            type="button"
            aria-label="Close message"
            onClick={onClose}
            className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-ink"
          >
            <X aria-hidden className="size-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
