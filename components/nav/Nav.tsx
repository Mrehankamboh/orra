"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ease } from "@/lib/motion";
import { heroNav } from "@/lib/hero-nav";
import { studio } from "@/lib/site";

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [raised, setRaised] = useState(!onHome);
  const reduce = useReducedMotion();
  const menuButton = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () =>
      setRaised(!onHome || window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onOpen = () => setOpen(true);
    window.addEventListener("orra:open-menu", onOpen);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("orra:open-menu", onOpen);
    };
  }, [onHome]);

  return (
    <>
      {/* Same chrome as hero top nav — only after leaving hero */}
      {raised ? (
        <header
          inert={open ? true : undefined}
          className="fixed inset-x-0 top-0 z-40 bg-[#020806]/85 backdrop-blur-md"
        >
          <div className="grid grid-cols-[1fr_auto_1fr] items-center px-5 py-5 sm:px-8 md:px-10 md:py-7">
            <a
              href="/"
              className="col-start-1 flex items-center gap-3 justify-self-start sm:gap-4"
            >
              <span className="text-[22px] font-medium tracking-[-0.05em] sm:text-[26px] md:text-[28px]">
                <span className="text-accent">/</span>
                <span className="text-white">nk</span>
              </span>
              <span className="hidden text-[9px] uppercase tracking-[0.36em] text-white/55 sm:inline">
                Creativity powerhouse
              </span>
            </a>

            <nav aria-label="Primary" className="col-start-2 hidden md:block">
              <ul className="flex items-center gap-7 lg:gap-9">
                {heroNav.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-[13px] tracking-[0.06em] text-white/75 transition-colors duration-300 hover:text-white"
                    >
                      {item.active ? (
                        <>
                          <span className="text-accent">/</span>
                          <span> {item.label}</span>
                        </>
                      ) : (
                        item.label
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="col-start-3 flex items-center justify-self-end gap-3">
              <button
                type="button"
                className="hidden items-center gap-1 text-[11px] tracking-[0.2em] text-white/75 md:inline-flex"
                aria-label="Language ENG"
              >
                ENG
                <span aria-hidden="true" className="text-[9px] opacity-70">
                  ⌵
                </span>
              </button>
              <button
                ref={menuButton}
                type="button"
                className="relative flex h-10 w-10 items-center justify-center md:hidden"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen((value) => !value)}
              >
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                <span className="relative block h-3 w-5">
                  <span
                    className={`absolute left-0 h-px w-5 bg-white transition-transform duration-500 ${open ? "top-1/2 rotate-45" : "top-0"}`}
                  />
                  <span
                    className={`absolute left-0 top-1/2 h-px w-5 -translate-y-1/2 bg-white transition-opacity duration-500 ${open ? "opacity-0" : "opacity-100"}`}
                  />
                  <span
                    className={`absolute bottom-0 left-0 h-px w-5 bg-white transition-transform duration-500 ${open ? "top-1/2 -rotate-45" : ""}`}
                  />
                </span>
              </button>
            </div>
          </div>
        </header>
      ) : null}

      <AnimatePresence>
        {open ? (
          <MobileMenu id={panelId} onClose={close} reduce={Boolean(reduce)} />
        ) : null}
      </AnimatePresence>
    </>
  );
}

function MobileMenu({
  id,
  onClose,
  reduce,
}: {
  id: string;
  onClose: () => void;
  reduce: boolean;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = panelRef.current;
    if (!node) return;
    const previous = document.activeElement as HTMLElement | null;
    const focusable = Array.from(
      node.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
    );
    focusable[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      previous?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      ref={panelRef}
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 flex flex-col bg-[#020806] px-5 py-5 sm:px-6"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.35, ease }}
    >
      <div className="flex items-center justify-between">
        <a href="/" onClick={onClose} className="text-[22px] font-medium tracking-[-0.05em]">
          <span className="text-accent">/</span>nk
        </a>
        <button
          type="button"
          className="h-11 px-1 text-[13px] tracking-[0.16em] text-muted"
          onClick={onClose}
        >
          Close
        </button>
      </div>

      <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center">
        <ul className="flex flex-col gap-2">
          {heroNav.map((item, index) => (
            <li key={item.label} className="overflow-hidden border-b border-white/10">
              <motion.a
                href={item.href}
                data-entrance
                onClick={onClose}
                className="flex items-baseline justify-between py-4"
                initial={reduce ? false : { y: 28, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: reduce ? 0 : 0.5,
                  delay: reduce ? 0 : 0.08 + index * 0.05,
                  ease,
                }}
              >
                <span className="text-[clamp(2rem,9vw,3.4rem)] font-medium leading-none tracking-[-0.03em]">
                  {item.active ? (
                    <>
                      <span className="text-accent">/</span> {item.label}
                    </>
                  ) : (
                    item.label
                  )}
                </span>
                <span className="text-[11px] tracking-[0.2em] text-muted">0{index + 1}</span>
              </motion.a>
            </li>
          ))}
        </ul>
      </nav>

      <p className="pb-4 text-[11px] tracking-[0.18em] text-muted">{studio.category}</p>
    </motion.div>
  );
}
