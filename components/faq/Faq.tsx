"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What kind of studio is ORRA?",
    answer:
      "A spatial studio working across identity, interface, and moving image. We give ambitious ideas a precise form: quiet, structural, and built to be felt.",
  },
  {
    question: "What do you take on?",
    answer:
      "Identity, sites, platforms, and motion. A project can be one of these, or the set of them. Each engagement is shaped around the work, not a fixed package.",
  },
  {
    question: "Do you design and build?",
    answer:
      "Yes. Direction, design, and build sit in one practice. The interface is made to be felt, and the pages are made to hold their shape after launch.",
  },
  {
    question: "How does a project start?",
    answer:
      "With a note. Share the outline, the constraint, or the feeling you want the work to leave behind. We read every message and reply from the studio address.",
  },
  {
    question: "What do we leave you with?",
    answer:
      "A finished piece and a system you can extend: type, color, and the way a page opens. The next project can be added without starting the design over.",
  },
  {
    question: "When can we begin?",
    answer:
      "When the brief is clear. Write directly and we will tell you the first step, the shape of the work, and how we will move.",
  },
] as const;

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative scroll-mt-24 overflow-hidden px-4 py-24 sm:px-6 md:px-10 md:py-32 lg:px-14"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-[#00f5a0]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[860px]">
        <header className="text-center">
          <p className="text-[12px] font-medium tracking-[0.16em] text-accent">// FAQ</p>
          <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95] tracking-[-0.04em]">
            Questions,
            <span className="italic"> answered.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-white/55">
            A few notes on the practice, before you write.
          </p>
        </header>

        <div className="mt-12 overflow-hidden rounded-[28px] border border-white/10 bg-[#07110e] px-5 shadow-[0_0_80px_rgba(0,245,160,0.06)] sm:px-8">
          {faqs.map((item, index) => {
            const expanded = open === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            return (
              <div key={item.question} className="border-b border-white/10 last:border-b-0">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpen(expanded ? null : index)}
                    className="flex w-full items-center gap-4 py-6 text-left sm:gap-6 sm:py-7"
                  >
                    <span className="w-7 shrink-0 text-[12px] tracking-[0.16em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 font-serif text-[clamp(1.25rem,2.2vw,1.7rem)] leading-snug tracking-[-0.03em] transition-colors duration-500 ${ease} ${
                        expanded ? "text-white" : "text-white/72"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${ease} ${
                        expanded ? "border-accent/70 text-accent" : "border-white/15 text-white/70"
                      }`}
                      aria-hidden="true"
                    >
                      <span className="absolute h-px w-3 bg-current" />
                      <span
                        className={`absolute h-3 w-px bg-current transition-transform duration-700 ${ease} motion-reduce:transition-none ${
                          expanded ? "rotate-90" : "rotate-0"
                        }`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-700 ${ease} motion-reduce:transition-none ${
                    expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`max-w-2xl pb-7 pl-11 pr-2 text-[15px] leading-[1.75] text-white/62 transition-[opacity,transform] duration-700 sm:pl-[3.25rem] ${ease} motion-reduce:transition-none ${
                        expanded ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
                      }`}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
