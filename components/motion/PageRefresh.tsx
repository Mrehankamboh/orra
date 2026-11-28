"use client";

import { Logo } from "@/components/brand/Logo";
import { ScrollTrigger } from "@/lib/gsap";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const ease = [0.76, 0, 0.24, 1] as const;

/** Full-screen cover. Text waits for `orra:refresh-done`, then rises. */
export function PageRefresh() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);
  const armed = useRef(false);
  if (!armed.current && typeof document !== "undefined") {
    armed.current = true;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.dataset.refresh = "1";
    }
  }
  const barRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduce === null) return;
    const root = document.documentElement;
    if (reduce) {
      delete root.dataset.refresh;
      root.style.overflow = "";
      window.dispatchEvent(new Event("orra:refresh-done"));
      setShow(false);
      return;
    }

    root.style.overflow = "hidden";

    let frame = 0;
    let hideTimer = 0;
    let unlockTimer = 0;
    let done = false;
    const start = performance.now();
    const duration = 1100;
    const exitMs = 850;

    const finish = () => {
      if (done) return;
      done = true;
      delete root.dataset.refresh;
      window.dispatchEvent(new Event("orra:refresh-done"));
      setShow(false);
    };

    const unlock = () => {
      root.style.overflow = "";
      ScrollTrigger.refresh();
    };

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      if (barRef.current) barRef.current.style.transform = `scaleX(${eased})`;
      if (countRef.current) {
        countRef.current.textContent = String(Math.round(eased * 100)).padStart(3, "0");
      }
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    hideTimer = window.setTimeout(finish, duration + 140);
    unlockTimer = window.setTimeout(unlock, duration + 140 + exitMs);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(hideTimer);
      window.clearTimeout(unlockTimer);
      unlock();
    };
  }, [reduce]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="page-refresh"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#020504]"
          initial={false}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease }}
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00f5a0]/12 blur-3xl" />
          <div className="relative flex flex-col items-center">
            <Logo stacked markClassName="h-28 w-28 sm:h-36 sm:w-36" />
            <div className="mt-8 h-px w-36 overflow-hidden bg-white/15">
              <span ref={barRef} className="block h-px origin-left scale-x-0 bg-accent" />
            </div>
            <span
              ref={countRef}
              className="mt-4 text-[11px] tabular-nums tracking-[0.32em] text-white/45"
            >
              000
            </span>
          </div>
          <span className="absolute inset-x-0 bottom-0 h-px bg-accent" />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
