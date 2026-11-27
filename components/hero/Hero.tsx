"use client";

import { motion, useReducedMotion } from "framer-motion";
import { heroNav } from "@/lib/hero-nav";

const ease = [0.22, 1, 0.36, 1] as const;

/** Hero plate stays original; rain overlay only scrolls existing green sparks. */
export function Hero() {
  const reduce = useReducedMotion();
  const anim = !reduce;

  return (
    <section
      id="top"
      className="hero-section relative h-[100svh] w-full overflow-hidden bg-[#020806]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-plate.jpg"
        alt=""
        width={1280}
        height={720}
        decoding="async"
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-cover object-center"
        draggable={false}
      />

      <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden="true">
        <div className="hero-bg-glow hero-bg-glow--a" />
        <div className="hero-bg-glow hero-bg-glow--b" />
        <div className="hero-bg-glow hero-bg-glow--c" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-[3] mix-blend-soft-light"
        aria-hidden="true"
      >
        <div className="hero-bg-glow hero-bg-glow--a" style={{ opacity: 0.5 }} />
        <div className="hero-bg-glow hero-bg-glow--c" style={{ opacity: 0.45 }} />
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-[4] bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(2,8,6,0.45)_100%)]"
        aria-hidden="true"
      />

      <header className="absolute inset-x-0 top-0 z-20 grid grid-cols-[1fr_auto_1fr] items-center px-5 py-5 sm:px-8 md:px-10 md:py-7">
        <a href="#top" className="col-start-1 flex items-center gap-3 justify-self-start sm:gap-4">
          <span className="text-[22px] font-medium tracking-[-0.05em] sm:text-[26px] md:text-[28px]">
            <span className="text-accent">/</span>
            <span className="text-white">nk</span>
          </span>
          <span className="hidden text-[9px] uppercase tracking-[0.36em] text-white/55 sm:inline">
            Creativity powerhouse
          </span>
        </a>

        <nav aria-label="Hero" className="col-start-2 hidden md:block">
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
            type="button"
            className="relative flex h-10 w-10 items-center justify-center md:hidden"
            aria-label="Open menu"
            onClick={() => window.dispatchEvent(new Event("orra:open-menu"))}
          >
            <span className="relative block h-3 w-5">
              <span className="absolute left-0 top-0 h-px w-5 bg-white" />
              <span className="absolute left-0 top-1/2 h-px w-5 -translate-y-1/2 bg-white" />
              <span className="absolute bottom-0 left-0 h-px w-5 bg-white" />
            </span>
          </button>
        </div>
      </header>

      <div className="pointer-events-none absolute inset-0 z-20">
        <motion.div
          className="absolute left-[5%] top-[28%] max-w-[min(42vw,420px)] sm:left-[6%] sm:top-[30%] md:left-[7%]"
          initial={anim ? { opacity: 0, y: 18 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
        >
          <p className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-white/70">
            <span className="inline-block h-px w-5 bg-accent" aria-hidden="true" />
            Works
          </p>
          <h1 className="text-[clamp(1.55rem,3.6vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.03em] text-white">
            For crafting bold
            <br />
            digital realities,
          </h1>
          <p className="mt-4 max-w-[28rem] text-[13px] leading-relaxed text-white/65 sm:text-sm">
            A spatial studio for identity, interface, and moving image. We give
            ambitious ideas a precise form — quiet, structural, and built to be felt.
          </p>
          <div className="pointer-events-auto mt-6 flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex h-11 items-center rounded-full border border-accent px-5 text-[12px] uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-accent hover:text-[#020806]"
            >
              View work
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center rounded-full border border-white/30 px-5 text-[12px] uppercase tracking-[0.18em] text-white/85 transition-colors duration-300 hover:border-white hover:text-white"
            >
              Start a project
            </a>
          </div>
        </motion.div>

        <motion.p
          className="absolute bottom-[26%] right-[6%] max-w-[min(40vw,380px)] text-right text-[clamp(1.55rem,3.6vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.03em] text-white sm:bottom-[24%] md:right-[8%]"
          initial={anim ? { opacity: 0, y: 18 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
        >
          the world is
          <br />
          our canvas
        </motion.p>
        <motion.p
          className="absolute bottom-[14%] right-[6%] max-w-[16rem] text-right text-[13px] leading-relaxed text-white/65 sm:bottom-[13%] sm:text-sm md:right-[8%]"
          initial={anim ? { opacity: 0, y: 18 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
        >
          Direction, design, and build — one practice, shaped around the work.
        </motion.p>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-5 pb-5 sm:px-8 sm:pb-6 md:px-10 md:pb-8">
        <a
          href="#top"
          className="mb-1 inline-flex h-8 w-8 items-center justify-center"
          aria-label="Home"
        >
          <span
            className="block h-5 w-7 rounded-[40%] border border-accent/80 shadow-[0_0_12px_rgba(0,245,160,0.55)]"
            style={{
              background:
                "radial-gradient(ellipse at 30% 40%, rgba(0,245,160,0.85), transparent 70%)",
            }}
            aria-hidden="true"
          />
        </a>

        <a
          href="#about"
          className="mb-1 flex flex-col items-center gap-2"
          aria-label="Scroll to discover"
        >
          <span
            className="text-[9px] uppercase tracking-[0.28em] text-white/55"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Scroll to discover
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(0,245,160,0.8)]" />
        </a>
      </div>
    </section>
  );
}
