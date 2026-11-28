type LogoProps = {
  className?: string;
  markClassName?: string;
  /** Mark above the name. Used on the refresh screen. */
  stacked?: boolean;
};

/** Folded hex mark, shared by the header and the refresh screen. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-mark.png"
      alt=""
      width={426}
      height={480}
      className={`object-contain ${className}`}
    />
  );
}

export function Logo({ className = "", markClassName = "h-10 w-10", stacked = false }: LogoProps) {
  return (
    <span
      className={
        stacked
          ? `inline-flex flex-col items-center ${className}`
          : `inline-flex items-center gap-3 ${className}`
      }
    >
      <LogoMark className={stacked ? markClassName || "h-28 w-28" : markClassName} />
      <span className={stacked ? "mt-6 flex flex-col items-center leading-none" : "flex flex-col leading-none"}>
        <span
          className={
            stacked
              ? "text-[13px] font-medium tracking-[0.46em] text-white sm:text-[15px]"
              : "text-[13px] font-medium tracking-[0.28em] text-white sm:text-[15px]"
          }
        >
          ORRA
        </span>
        <span
          className={
            stacked
              ? "mt-2 text-[9px] font-medium tracking-[0.34em] text-white/45"
              : "mt-1 text-[8px] font-medium tracking-[0.24em] text-white/50"
          }
        >
          CREATIVE STUDIO
        </span>
      </span>
    </span>
  );
}
