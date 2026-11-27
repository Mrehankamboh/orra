import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer/Footer";
import { Nav } from "@/components/nav/Nav";
import { getProject, projects } from "@/lib/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Work — ORRA" };
  return {
    title: `${project.title} — ORRA`,
    description: project.lead,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const count = String(projects.length).padStart(2, "0");
  const current = String(index + 1).padStart(2, "0");

  const facts = [
    { label: "Year", value: project.year },
    { label: "Role", value: project.role },
    { label: "Practice", value: project.category },
    { label: "Index", value: `${current} / ${count}` },
  ];

  return (
    <>
      <a className="skip-link" href="#project">
        Skip to content
      </a>
      <Nav />
      <main id="project" className="relative overflow-hidden bg-[#020504] px-4 pb-24 pt-28 sm:px-6 md:px-10 md:pt-32 lg:px-14">
        <div
          className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#00f5a0]/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-16 top-[40%] h-80 w-80 rounded-full bg-[#00c896]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1180px]">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.22em] text-white/60 transition-colors duration-300 hover:text-accent"
          >
            <span className="text-accent">/</span> All work
          </Link>

          <header className="mt-8 max-w-4xl">
            <p className="text-[12px] font-medium tracking-[0.16em] text-accent">// {project.category}</p>
            <h1 className="mt-4 font-serif text-[clamp(3.2rem,8vw,6.4rem)] leading-[0.92] tracking-[-0.045em]">
              {project.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{project.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[12px] text-white/75"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {tag}
                </li>
              ))}
            </ul>
          </header>

          <figure className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[28px] border border-white/10 bg-[#07110e] shadow-[0_0_80px_rgba(0,245,160,0.07)] md:mt-12">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              priority
              sizes="(min-width: 1180px) 1180px, 100vw"
              className="object-cover"
            />
          </figure>

          <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-white/10 bg-white/10 sm:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-[#07110e] px-5 py-5">
                <dt className="text-[11px] uppercase tracking-[0.2em] text-white/40">{fact.label}</dt>
                <dd className="mt-2 text-sm text-white/90">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-14 max-w-3xl font-serif text-[clamp(1.6rem,3vw,2.15rem)] leading-snug tracking-[-0.03em] text-white/90">
            {project.lead}
          </p>

          <ol className="mt-12">
            {project.chapters.map((chapter, chapterIndex) => (
              <li
                key={chapter.title}
                className="grid gap-4 border-t border-white/10 py-10 md:grid-cols-12 md:gap-8 md:py-14"
              >
                <div className="md:col-span-4">
                  <p className="text-[12px] tracking-[0.18em] text-accent">
                    {String(chapterIndex + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(1.8rem,3vw,2.5rem)] leading-none tracking-[-0.03em]">
                    {chapter.title}
                  </h2>
                </div>
                <p className="text-base leading-[1.75] text-white/72 md:col-span-7 md:col-start-6 md:text-[17px]">
                  {chapter.body}
                </p>
              </li>
            ))}
          </ol>

          <blockquote className="border-t border-white/10 py-12">
            <p className="max-w-3xl font-serif text-[clamp(1.8rem,4vw,3rem)] leading-[1.15] tracking-[-0.03em]">
              {project.line}
              <span className="text-accent"> /</span>
            </p>
          </blockquote>

          <Link
            href={`/work/${next.slug}`}
            className="group grid overflow-hidden rounded-[28px] border border-white/10 bg-[#07110e] transition-colors duration-300 hover:border-accent/50 md:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="relative min-h-[220px] md:min-h-[320px]">
              <Image
                src={next.image}
                alt={next.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#07110e]/30" />
            </div>
            <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 md:p-10">
              <p className="text-[12px] uppercase tracking-[0.2em] text-white/45">Next project</p>
              <div>
                <p className="text-[12px] tracking-[0.14em] text-accent">{next.category}</p>
                <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-none tracking-[-0.03em] group-hover:text-accent">
                  {next.title}
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">{next.summary}</p>
              </div>
              <span className="text-[13px] text-white/80">Open project →</span>
            </div>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
