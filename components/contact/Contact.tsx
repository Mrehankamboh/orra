import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { socials, studio } from "@/lib/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-[100svh] scroll-mt-24 items-center overflow-hidden border-t border-white/10 px-4 py-24 sm:px-6 md:px-10 md:py-28 lg:px-14"
    >
      <div
        className="pointer-events-none absolute right-[-8%] top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-[#00f5a0]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1400px]">
        <div className="grid items-end gap-8 md:grid-cols-12 md:gap-10">
          <p className="text-[12px] font-medium tracking-[0.16em] text-accent md:col-span-2 md:pb-3">
            // CONTACT
          </p>
          <LineReveal
            className="font-serif text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.96] tracking-[-0.045em] md:col-span-10"
            lines={["Have something", "interesting in mind?"]}
            italicIndex={1}
          />
        </div>

        <Reveal className="mt-12 md:mt-16">
          <div className="grid overflow-hidden rounded-[28px] border border-white/10 bg-white/10 shadow-[0_20px_70px_rgba(0,0,0,0.35)] md:grid-cols-12">
            <a
              href={studio.mailto}
              className="group flex flex-col justify-between bg-[#07110e] p-7 transition-colors duration-500 hover:bg-[#0a1612] sm:p-10 md:col-span-7"
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/40">Write to the studio</p>
              <p className="mt-10 break-words text-[clamp(1.7rem,3.4vw,3rem)] font-bold leading-[1.05] tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent">
                {studio.email}
              </p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/50">
                A direct note is enough. We read every message and reply from this address.
              </p>
            </a>

            <div className="flex flex-col bg-[#07110e] p-7 sm:p-10 md:col-span-5 md:border-l md:border-white/10">
              <p className="max-w-sm text-base leading-relaxed text-white/60 md:text-lg">
                Share the outline, the constraint, or the feeling you want the work to leave behind.
              </p>
              <a
                href={studio.mailto}
                className="mt-8 inline-flex h-12 w-fit items-center gap-2 rounded-full border border-accent/70 px-6 text-[13px] text-white transition-colors duration-300 hover:bg-accent hover:text-[#020806]"
              >
                Start a conversation
                <Arrow />
              </a>
              <ul className="mt-10 border-t border-white/10">
                {socials.map((item) => (
                  <li key={item.label} className="border-b border-white/10">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between py-4 text-sm text-white/70 transition-colors duration-300 hover:text-white"
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="text-accent transition-transform duration-300 group-hover:translate-x-1"
                      >
                        /
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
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
