"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { PageRefresh } from "@/components/motion/PageRefresh";
import { SiteText } from "@/components/motion/SiteText";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <SiteText />
      <PageRefresh />
      {children}
    </MotionConfig>
  );
}
