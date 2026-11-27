import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { socials, studio } from "@/lib/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-[100svh] scroll-mt-24 items-center justify-center overflow-hidden px-4 py-24 sm:px-6 md:py-32"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00f5a0]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[720px] text-center">
        <p className="text-[12px] font-medium tracking-[0.16em] text-accent">// CONTACT</p>
        <LineReveal
          className="mt-5 font-serif text-[clamp(2.5rem,6vw,4.6rem)] leading-[0.95] tracking-[-0.04em]"
          lines={["Have something", "interesting in mind?"]}
          italicIndex={1}
        />
        <Reveal className="mx-auto mt-6 max-w-md">
          <p className="text-base leading-relaxed text-white/55 md:text-lg">
            Share the outline, the constraint, or the feeling you want the work to leave behind.
          </p>
        </Reveal>

        <Reveal className="mt-10" delay={0.06}>
          <div className="rounded-[28px] border border-white/10 bg-[#07110e] px-6 py-10 shadow-[0_0_80px_rgba(0,245,160,0.08)] sm:px-12 sm:py-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/40">Write to the studio</p>
            <a
              href={studio.mailto}
              className="mt-4 inline-block font-serif text-[clamp(1.5rem,3.2vw,2.35rem)] tracking-[-0.03em] transition-colors duration-300 hover:text-accent"
            >
              {studio.email}
            </a>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-white/50">
              A direct note is enough. We read every message and reply from this address.
            </p>
            <a
              href={studio.mailto}
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full border border-accent/70 px-6 text-[13px] text-white transition-colors duration-300 hover:bg-accent hover:text-[#020806]"
            >
              Start a conversation
              <Arrow />
            </a>

            <ul className="mt-10 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-8">
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center rounded-full border border-white/10 bg-white/5 px-4 text-[12px] tracking-[0.08em] text-white/70 transition-colors duration-300 hover:border-accent/60 hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
