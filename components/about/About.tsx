import Image from "next/image";
import { HoverButton } from "@/components/ui/HoverButton";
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
      className="relative scroll-mt-24 overflow-hidden border-t border-white/10 px-5 py-28 sm:px-6 md:px-10 md:py-36 lg:px-14 lg:py-44"
    >
      <div
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#00f5a0]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid gap-8 md:grid-cols-12 md:gap-x-8">
          <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-muted md:col-span-2 md:pt-4">
            <span className="inline-block h-px w-6 bg-accent" aria-hidden="true" />
            01 Studio
          </p>

          <LineReveal
            className="font-serif text-[clamp(2.15rem,4.8vw,4.6rem)] leading-[1.02] tracking-[-0.035em] md:col-span-10"
            lines={[
              "We transform ambitious ideas",
              "into meaningful digital",
              "experiences.",
            ]}
          />
        </div>

        <div className="mt-14 grid items-center gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <figure className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#07110e] shadow-[0_0_80px_rgba(0,245,160,0.08)]">
              <div className="relative aspect-[4/3] sm:aspect-[5/4]">
                <Image
                  src="/work/spatial.jpg"
                  alt="A dark form traced in green light."
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-[#020504] via-[#020504]/75 to-transparent px-6 pb-6 pt-20">
                <span className="text-[12px] font-medium tracking-[0.16em] text-accent">// STUDIO</span>
                <span className="text-sm text-white/75">Identity, interface, moving image</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
              ORRA is a spatial studio working across identity, interface, and
              moving image. We give ambitious ideas a precise form: quiet,
              structural, and built to be felt.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              Direction sets the frame. Design gives it a quiet form. Build
              makes the interface hold that form after launch.
            </p>
            <HoverButton href="#work" className="mt-8 h-11 px-5 text-[13px]">
              Selected work
            </HoverButton>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-3 lg:mt-16">
          {practices.map((item) => (
            <li
              key={item.n}
              className="rounded-[22px] border border-white/10 bg-[#07110e] px-6 py-7 transition-colors duration-500 hover:border-accent/45"
            >
              <span className="text-[12px] tracking-[0.2em] text-accent">{item.n}</span>
              <span className="mt-6 block text-2xl tracking-[-0.03em]">{item.title}</span>
              <span className="mt-3 block max-w-[16rem] text-sm leading-relaxed text-muted">
                {item.note}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
