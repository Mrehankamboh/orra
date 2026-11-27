export const ease = [0.22, 1, 0.36, 1] as const;

export const uiDuration = 0.45;
export const scrollDuration = 0.95;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
