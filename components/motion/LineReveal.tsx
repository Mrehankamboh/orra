"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

type LineRevealProps = {
  lines: readonly string[];
  className?: string;
  italicIndex?: number;
};

export function LineReveal({ lines, className, italicIndex }: LineRevealProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      gsap.from(ref.current.querySelectorAll<HTMLElement>("[data-line]"), {
        yPercent: 110,
        duration: 1.05,
        ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: "top 82%" },
      });
    },
    { scope: ref },
  );

  return (
    <h2 ref={ref} data-risen className={className}>
      {lines.map((line, index) => (
        <span key={line} className="-mb-[0.06em] block overflow-hidden pb-[0.18em]">
          <span
            data-line
            className={index === italicIndex ? "block italic" : "block"}
          >
            {line}
          </span>
        </span>
      ))}
    </h2>
  );
}
