"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/brand/Logo";
import { heroNav } from "@/lib/hero-nav";

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  play,
  delay,
  className = "",
  as = "span",
}: {
  children: ReactNode;
  play: boolean;
  delay: number;
  className?: string;
  as?: "span" | "div";
}) {
  const Clip = as;
  const Inner = as === "div" ? motion.div : motion.span;
  return (
    <Clip className={`block overflow-hidden ${className}`}>
      <Inner
        className="block"
        initial={play ? false : { y: "115%" }}
        animate={play ? { y: "0%" } : { y: "115%" }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </Inner>
    </Clip>
  );
}

/** Portal hero matched to the reference frame. Plate has no type baked in. */
export function Hero() {
  const reduce = useReducedMotion();
  const [stuck, setStuck] = useState(false);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (reduce === null) return;
    if (reduce) {
      setPlay(true);
      return;
    }
    const start = () => setPlay(true);
    window.addEventListener("orra:refresh-done", start);
    const fallback = window.setTimeout(start, 2400);
    if (document.documentElement.dataset.refresh !== "1") start();
    return () => {
      window.removeEventListener("orra:refresh-done", start);
      window.clearTimeout(fallback);
    };
  }, [reduce]);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="top"
      className="hero-section relative h-[100svh] min-h-[700px] w-full overflow-hidden bg-[#020504]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-portal.jpg"
        alt=""
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[68%_center]"
        draggable={false}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(2,5,4,0.88)_0%,rgba(2,5,4,0.55)_34%,rgba(2,5,4,0.12)_58%,transparent_72%)]"
        aria-hidden="true"
      />

      <header
        className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-4 px-5 py-5 transition-colors duration-300 sm:px-8 lg:px-10 lg:py-6 ${stuck ? "bg-[#020504]/85 backdrop-blur-md" : ""}`}
      >
        <a href="#top" className="flex items-center" aria-label="ORRA, creative studio">
          <Logo />
        </a>

        <nav aria-label="Hero" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <ul className="flex items-center gap-8 xl:gap-10">
            {heroNav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-[14px] text-white/80 transition-colors duration-300 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden h-10 items-center gap-2 rounded-full border border-accent/80 px-4 text-[13px] text-white transition-colors duration-300 hover:bg-accent hover:text-[#020806] sm:inline-flex"
          >
            Let&apos;s Talk
            <span aria-hidden="true">→</span>
          </a>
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

      <div className="relative z-10 flex h-full items-center px-5 pb-10 pt-24 sm:px-8 lg:px-12">
        <div className="max-w-[820px] sm:ml-6 md:ml-10 lg:ml-14">
          <Reveal play={play} delay={0.35} className="mb-5">
            <span className="flex items-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/45 bg-black/30 py-1.5 pl-2 pr-3.5 text-[10px] uppercase tracking-[0.22em] text-white/85">
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(0,245,160,0.9)]" />
                Next-gen digital studio
              </span>
              <span className="ml-3 hidden items-center sm:inline-flex" aria-hidden="true">
                <span className="h-px w-12 bg-gradient-to-r from-accent/80 to-transparent" />
                <span className="h-2 w-2 rounded-full border border-accent/60" />
              </span>
            </span>
          </Reveal>

          <h1 className="text-[clamp(2.75rem,8.4vw,7.6rem)] font-bold leading-[0.88] tracking-[-0.05em] text-white">
            <Reveal play={play} delay={0.46} className="pb-[0.06em]">
              Turn Ideas
            </Reveal>
            <Reveal play={play} delay={0.58} className="pb-[0.06em]">
              Into <span className="text-accent">Impact.</span>
            </Reveal>
          </h1>

          <Reveal play={play} delay={0.72} className="mt-6">
            <span className="block max-w-[34rem] text-base leading-snug text-white/80 sm:text-lg">
              Modern design. Powerful technology. Real results.
            </span>
          </Reveal>
          <Reveal play={play} delay={0.82} className="mt-3">
            <span className="block max-w-[36rem] text-[15px] leading-relaxed text-white/60 sm:text-base">
              A spatial studio for identity, interface, and moving image. We give
              ambitious ideas a precise form — quiet, structural, and built to be felt.
            </span>
          </Reveal>

          <Reveal play={play} delay={0.9} as="div" className="mt-6">
          <dl className="flex flex-wrap gap-x-8 gap-y-3">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-white/45">Projects</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-white">50+</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-white/45">Clients</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-white">35+</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-white/45">Years</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-white">3+</dd>
            </div>
          </dl>
          </Reveal>

          <Reveal play={play} delay={0.94} as="div" className="mt-7">
          <span className="flex flex-wrap items-center gap-5">
            <a
              href="#work"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-accent px-6 text-[15px] font-medium text-[#04140e] transition-colors duration-300 hover:bg-white"
            >
              <span className="h-2 w-2 rounded-full bg-[#04140e]" aria-hidden="true" />
              Explore Our Work
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-[15px] text-white/85 transition-colors duration-300 hover:text-white"
            >
              Learn More
              <span aria-hidden="true">→</span>
            </a>
          </span>
          </Reveal>
        </div>
      </div>

    </section>
  );
}
