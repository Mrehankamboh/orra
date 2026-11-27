"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { PageRefresh } from "@/components/motion/PageRefresh";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <PageRefresh />
      {children}
    </MotionConfig>
  );
}
