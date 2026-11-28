import type { ReactNode } from "react";

type HoverButtonProps = {
  href: string;
  children: ReactNode;
  /** Solid green pill, or an outline pill. */
  variant?: "solid" | "ghost";
  /** y slides the icon down. d slides it up and to the right. */
  dir?: "y" | "d";
  className?: string;
};

function Icon({ dir }: { dir: "y" | "d" }) {
  if (dir === "d") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  );
}

/** Label and icon slide in together while a fill sweeps across the pill. */
export function HoverButton({
  href,
  children,
  variant = "ghost",
  dir = "y",
  className = "",
}: HoverButtonProps) {
  return (
    <a
      href={href}
      className={`orra-btn ${variant === "solid" ? "is-solid" : "is-ghost"} ${dir === "d" ? "dir-d" : "dir-y"} ${className}`}
    >
      <span className="orra-btn-fill" aria-hidden="true" />
      <span className="orra-btn-lbl">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <span className="orra-btn-ico" aria-hidden="true">
        <span className="a1">
          <Icon dir={dir} />
        </span>
        <span className="a2">
          <Icon dir={dir} />
        </span>
      </span>
    </a>
  );
}
