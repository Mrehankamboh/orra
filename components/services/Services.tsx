"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { services } from "@/lib/services";

export function Services() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLElement>(null);
  const current = services[active];

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;
      gsap.from(root.current.querySelectorAll("[data-service]"), {
        y: 22,
        opacity: 0,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.06,
        scrollTrigger: { trigger: root.current, start: "top 78%" },
      });
    },
    { scope: root },
  );

  return (
    <section
      id="services"
      ref={root}
      className="scroll-mt-24 bg-forest px-5 py-28 sm:px-6 md:px-10 md:py-40 lg:px-14"
    >
      <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
        <h2 className="text-[11px] uppercase tracking-[0.28em] text-muted">Services</h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted md:text-base">
          Five practices, one studio. Each engagement is shaped around the work.
        </p>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <ul className="border-t border-white/15 lg:col-span-7">
          {services.map((service, index) => {
            const selected = index === active;
            return (
              <li key={service.title} data-service className="border-b border-white/15">
                <button
                  type="button"
                  className="grid w-full grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-3 py-6 text-left md:grid-cols-[3.5rem_1fr_auto] md:py-7"
                  aria-pressed={selected}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                >
                  <span className="text-[11px] tracking-[0.2em] text-muted">
                    {service.number}
                  </span>
                  <span
                    className={`font-serif text-[clamp(1.65rem,3vw,2.7rem)] leading-none tracking-[-0.03em] transition-colors duration-500 ${selected ? "text-text" : "text-text/55"}`}
                  >
                    {service.title}
                  </span>
                  <span className="col-start-2 max-w-xs text-sm leading-relaxed text-muted md:col-start-auto md:max-w-[14rem] md:text-right">
                    {service.summary}
                  </span>
                </button>
                {selected ? (
                  <div className="relative mb-6 aspect-[4/3] overflow-hidden bg-bg lg:hidden">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:col-span-5 lg:sticky lg:top-28 lg:block">
          <div className="relative aspect-[4/3] overflow-hidden bg-bg">
          {services.map((service, index) => (
            <Image
              key={service.title}
              src={service.image}
              alt={index === active ? service.alt : ""}
              fill
              sizes="40vw"
              className={`object-cover transition-opacity duration-700 ${index === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#020504] to-transparent px-5 pb-5 pt-16 text-sm text-text">
            {current.summary}
          </p>
          </div>
        </div>
      </div>
    </section>
  );
}
