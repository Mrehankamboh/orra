import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";

const practices = [
  { n: "01", title: "Direction", note: "The frame, the tone, the sequence." },
  { n: "02", title: "Design", note: "Form that stays quiet and precise." },
  { n: "03", title: "Build", note: "Interfaces made to be felt." },
] as const;

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-white/10 px-5 py-28 sm:px-6 md:px-10 md:py-36 lg:px-14 lg:py-44"
    >
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12 md:gap-x-8 md:gap-y-16">
        <div className="md:col-span-2">
          <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-muted">
            <span className="inline-block h-px w-6 bg-accent" aria-hidden="true" />
            01 Studio
          </p>
        </div>

        <LineReveal
          className="font-serif text-[clamp(2.15rem,4.8vw,4.6rem)] leading-[1.02] tracking-[-0.035em] md:col-span-10"
          lines={[
            "We transform ambitious ideas",
            "into meaningful digital",
            "experiences.",
          ]}
        />

        <Reveal className="md:col-span-5 md:col-start-3">
          <p className="max-w-md text-base leading-relaxed text-muted md:text-lg">
            ORRA is a spatial studio working across identity, interface, and
            moving image. We give ambitious ideas a precise form: quiet,
            structural, and built to be felt.
          </p>
          <a
            href="#work"
            className="mt-8 inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.22em] text-white/80 transition-colors duration-300 hover:text-accent"
          >
            Selected work
            <span aria-hidden="true" className="text-accent">
              /
            </span>
          </a>
        </Reveal>

        <ul className="grid gap-px bg-white/10 sm:grid-cols-3 md:col-span-8 md:col-start-3">
          {practices.map((item) => (
            <li
              key={item.n}
              className="bg-bg px-5 py-6 transition-colors duration-500 hover:bg-white/[0.03] sm:px-6 sm:py-8"
            >
              <span className="text-[11px] tracking-[0.22em] text-accent">{item.n}</span>
              <span className="mt-4 block text-lg tracking-[-0.02em]">{item.title}</span>
              <span className="mt-2 block max-w-[16rem] text-sm leading-relaxed text-muted">
                {item.note}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
