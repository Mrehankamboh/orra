"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** Rise for site copy. The hero and blocks that already reveal are left alone. */
export function SiteText() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let seen: IntersectionObserver | null = null;
    let nodes: HTMLElement[] = [];
    let fallback = 0;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      nodes = [...document.querySelectorAll<HTMLElement>("h1, h2, h3, p, dt, dd, [data-copy]")].filter(
        (el) => !el.closest("#top, [data-risen], [data-service], [role='region']") && !el.querySelector("[data-line]"),
      );
      if (!nodes.length) return;

      gsap.set(nodes, { y: 28, opacity: 0 });

      seen = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            gsap.to(entry.target, {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              overwrite: "auto",
            });
            seen?.unobserve(entry.target);
          });
        },
        { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
      );

      nodes.forEach((el) => seen?.observe(el));
    };

    if (document.documentElement.dataset.refresh === "1") {
      window.addEventListener("orra:refresh-done", run, { once: true });
      fallback = window.setTimeout(run, 2400);
    } else {
      run();
    }

    return () => {
      window.removeEventListener("orra:refresh-done", run);
      window.clearTimeout(fallback);
      seen?.disconnect();
      if (nodes.length) {
        gsap.killTweensOf(nodes);
        gsap.set(nodes, { clearProps: "opacity,transform" });
      }
    };
  }, [pathname]);

  return null;
}
