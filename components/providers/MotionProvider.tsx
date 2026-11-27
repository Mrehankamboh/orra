"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { PageRefresh } from "@/components/motion/PageRefresh";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <PageRefresh />
      {children}
    </MotionConfig>
  );
}
