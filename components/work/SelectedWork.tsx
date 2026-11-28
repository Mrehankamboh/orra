"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { showcaseProjects } from "@/lib/projects";

const stats = [
  { value: "50+", label: "Projects Completed", icon: "spark" },
  { value: "35+", label: "Happy Clients", icon: "people" },
  { value: "3+", label: "Years of Experience", icon: "mark" },
] as const;

export function SelectedWork() {
  const [index, setIndex] = useState(0);
  const featured = showcaseProjects[index];
  const rest = showcaseProjects.filter((project) => project.slug !== featured.slug);
  const count = String(showcaseProjects.length).padStart(2, "0");
  const current = String(index + 1).padStart(2, "0");

  const step = (dir: -1 | 1) => {
    setIndex((value) => (value + dir + showcaseProjects.length) % showcaseProjects.length);
  };

  return (
    <section
      id="work"
      className="relative scroll-mt-24 overflow-hidden bg-[#020806] px-4 py-20 sm:px-6 md:px-10 md:py-28 lg:px-14"
    >
      <div
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#00f5a0]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-[#00c896]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1180px]">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-[12px] font-medium tracking-[0.14em] text-accent">// PROJECTS</p>
              <h2 className="mt-3 text-[clamp(2.4rem,5vw,3.6rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
                Our selected
                <br />
                <span className="text-accent">work.</span>
              </h2>
            </div>
            <span className="hidden h-16 w-px bg-white/15 sm:block" aria-hidden="true" />
            <p className="max-w-[220px] text-sm leading-relaxed text-white/55">
              A showcase of our latest projects, crafted with passion and precision.
            </p>
          </div>
          <Link
            href={`/work/${showcaseProjects[0].slug}`}
            className="inline-flex h-11 items-center gap-2 self-start rounded-full border border-accent/70 px-5 text-[13px] text-white transition-colors duration-300 hover:bg-accent hover:text-[#020806] lg:self-center"
          >
            View All Projects
            <Arrow />
          </Link>
        </header>

        <article className="relative mt-8 overflow-hidden rounded-[28px] border border-white/10 bg-[#07110e] shadow-[0_0_80px_rgba(0,245,160,0.06)]">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[12px] text-white/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Featured Project
                </span>
                <h3 className="mt-6 text-[clamp(1.8rem,3vw,2.6rem)] font-semibold tracking-[-0.03em]">
                  <Link href={`/work/${featured.slug}`} className="inline-flex items-center gap-2 hover:text-accent">
                    {featured.title}
                    <Arrow />
                  </Link>
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">{featured.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-white/55">
                  {featured.tags.map((tag) => (
                    <li key={tag} className="inline-flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 flex items-center gap-4 text-sm text-white/80">
                <span className="tracking-[0.12em]">
                  {current} <span className="text-white/35">/ {count}</span>
                </span>
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={() => step(-1)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-accent hover:text-accent"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={() => step(1)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-accent hover:text-accent"
                >
                  ›
                </button>
              </div>
            </div>
            <Link href={`/work/${featured.slug}`} className="relative min-h-[260px] lg:min-h-[380px]">
              <Image
                src={featured.image}
                alt={featured.alt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#07110e] via-[#07110e]/20 to-transparent" />
            </Link>
          </div>
        </article>

        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {rest.map((project) => (
            <li key={project.slug}>
              <article className="flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#07110e] shadow-[0_0_40px_rgba(0,245,160,0.05)]">
                <div className="flex flex-1 flex-col p-5">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[12px] text-white/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {project.tags[0]}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em]">
                    <Link href={`/work/${project.slug}`} className="inline-flex items-center gap-2 hover:text-accent">
                      {project.title}
                      <Arrow />
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{project.line}</p>
                </div>
                <Link href={`/work/${project.slug}`} className="relative h-40">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-[#07110e]" />
                </Link>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-6 border-t border-white/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <ul className="grid flex-1 gap-6 sm:grid-cols-3">
            {stats.map((item) => (
              <li key={item.label} className="flex items-center gap-3 sm:border-r sm:border-white/10 sm:pr-6 sm:last:border-0">
                <StatIcon name={item.icon} />
                <span data-copy>
                  <span className="block text-xl font-semibold text-accent">{item.value}</span>
                  <span className="block text-[12px] text-white/50">{item.label}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link
            href="/#contact"
            className="inline-flex h-11 items-center gap-2 self-start rounded-full border border-accent/70 px-5 text-[13px] text-white transition-colors duration-300 hover:bg-accent hover:text-[#020806]"
          >
            Let&apos;s Work Together
            <Arrow />
          </Link>
        </div>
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

function StatIcon({ name }: { name: "spark" | "people" | "mark" }) {
  return (
    <span className="text-accent">
      {name === "spark" ? (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l1.6 6.2L20 10l-6.4 1.8L12 18l-1.6-6.2L4 10l6.4-1.8L12 2z" />
        </svg>
      ) : null}
      {name === "people" ? (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="9" r="1.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 18c.6-2.4 2.4-3.6 4.5-3.6S13 15.6 13.6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M14 14.6c1.6.2 2.8 1.2 3.4 3.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ) : null}
      {name === "mark" ? (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 16l5-10 5 10H7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9 16.5h6l1 3H8l1-3z" fill="currentColor" />
        </svg>
      ) : null}
    </span>
  );
}
