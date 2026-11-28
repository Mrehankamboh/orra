"use client";

import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroNav } from "@/lib/hero-nav";

const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Green pill that slides and resizes onto the active nav link, the same way the live marker moves. */
export function LiquidNav({ label }: { label: string }) {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);
  const hovering = useRef(false);
  const spy = useRef<number | null>(null);
  const placeRef = useRef<(index: number | null) => void>(() => {});
  const [active, setActive] = useState<number | null>(null);
  const [box, setBox] = useState({ x: 0, w: 0, h: 0 });

  const place = useCallback((index: number | null) => {
    const list = listRef.current;
    if (index === null || !list) {
      setActive(null);
      return;
    }
    const link = list.querySelectorAll("a")[index];
    if (!link) return;
    setActive(index);
    setBox({ x: link.offsetLeft, w: link.offsetWidth, h: link.offsetHeight });
  }, []);

  placeRef.current = place;

  useEffect(() => {
    const ids = heroNav.map((item) => item.href.split("#")[1] ?? "");
    let frame = 0;

    const sync = () => {
      frame = 0;
      const sections = ids
        .map((id) => document.getElementById(id))
        .filter((section): section is HTMLElement => section !== null);
      if (!sections.length) return;

      const line = window.innerHeight * 0.45;
      let id: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) id = section.id;
      }
      const doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) {
        id = sections[sections.length - 1].id;
      }
      const index = id ? ids.indexOf(id) : -1;
      spy.current = index >= 0 ? index : null;
      if (!hovering.current) placeRef.current(spy.current);
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const motion = reduce
    ? "none"
    : `translate 0.45s ${ease}, width 0.45s ${ease}, opacity 0.25s`;

  return (
    <nav aria-label={label} className="absolute left-1/2 hidden -translate-x-1/2 md:block">
      <ul
        ref={listRef}
        className="relative flex items-center rounded-full bg-[#020806]/45 p-1 backdrop-blur-md"
        onMouseLeave={() => {
          hovering.current = false;
          place(spy.current);
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-0 z-0 rounded-full"
          style={{
            height: box.h,
            width: active === null ? 0 : box.w,
            translate: `${box.x}px -50%`,
            background: "#00f5a0",
            opacity: active === null ? 0 : 1,
            transition: motion,
          }}
        />
        {heroNav.map((item, index) => {
          const on = active === index;
          return (
            <li key={item.label}>
              <a
                href={item.href}
                className="relative z-[1] block rounded-full px-3.5 py-[0.45rem] text-[14px] leading-none"
                style={{
                  color: on ? "#04140e" : "rgba(255,255,255,0.82)",
                  border: "none",
                  outline: "none",
                  boxShadow: "none",
                  transition: reduce ? "none" : "color 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                onMouseEnter={() => {
                  hovering.current = true;
                  place(index);
                }}
                onFocus={() => {
                  hovering.current = true;
                  place(index);
                }}
                onClick={() => place(index)}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
