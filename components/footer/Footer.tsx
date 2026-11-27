import { BackToTop } from "@/components/footer/BackToTop";
import { Newsletter } from "@/components/footer/Newsletter";
import { nav, socials, studio } from "@/lib/site";

const icons = {
  Instagram: InstagramIcon,
  Vimeo: VimeoIcon,
  "Are.na": ArenaIcon,
} as const;

export function Footer() {
  return (
    <footer className="bg-[#020504] px-4 py-10 sm:px-6 md:px-10 md:py-14 lg:px-14">
      <div className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[28px] border border-[#00f5a0]/25 bg-[#07110e] shadow-[0_0_80px_rgba(0,245,160,0.08)]">
        <img
          src="/footer-art.jpg"
          alt=""
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-[62%] object-cover object-right"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#07110e_0%,#07110e_38%,rgba(7,17,14,0.92)_62%,rgba(7,17,14,0.55)_100%)]" />

        <div className="relative grid gap-10 px-6 py-8 sm:px-8 sm:py-10 md:grid-cols-12 md:gap-8 md:px-10 md:py-12">
          <div className="md:col-span-4 md:pr-6">
            <h2 className="text-[clamp(2rem,3.5vw,2.85rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
              Let&apos;s create
              <br />
              something <span className="text-accent">amazing.</span>
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Have a project in mind? Share the outline, and we will shape the work with you.
            </p>
            <a
              href={studio.mailto}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-accent/80 px-5 text-[13px] text-white transition-colors duration-300 hover:bg-accent hover:text-[#04110c]"
            >
              Get in touch
              <Arrow />
            </a>
          </div>

          <div className="md:col-span-3 md:border-l md:border-white/10 md:pl-8">
            <a href="/" className="text-[22px] font-semibold tracking-[-0.04em]">
              <span className="text-accent">//</span> nk
            </a>
            <p className="mt-3 max-w-[200px] text-sm leading-relaxed text-white/55">{studio.blurb}</p>
            <ul className="mt-5 flex gap-2">
              {socials.map((item) => {
                const Icon = icons[item.label as keyof typeof icons];
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.label}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors duration-300 hover:border-accent hover:text-accent"
                    >
                      <Icon />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <p className="text-[13px] font-medium text-white">Quick links</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-white/55 transition-colors duration-300 hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-[13px] font-medium text-white">Newsletter</p>
            <p className="mt-3 max-w-[220px] text-sm leading-relaxed text-white/55">
              A note when there is new work from the studio.
            </p>
            <Newsletter />
          </div>
        </div>

        <div className="relative flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4 sm:px-8 md:px-10">
          <p className="text-[12px] text-white/40">© 2026 {studio.name}. All rights reserved.</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 7h8M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

function VimeoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9 7.5v9l8-4.5-8-4.5z" />
    </svg>
  );
}

function ArenaIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="4" y="4" width="6.5" height="6.5" rx="1" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" />
    </svg>
  );
}
