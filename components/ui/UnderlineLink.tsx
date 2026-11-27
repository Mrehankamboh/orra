import type { ReactNode } from "react";

export function UnderlineLink({
  href,
  children,
  className = "",
  onClick,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      onClick={onClick}
      className={`group relative inline-flex items-center ${className}`}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <span>{children}</span>
      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" />
    </a>
  );
}
