"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

export function MotionRoot() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const id = window.setTimeout(refresh, 400);
    window.addEventListener("load", refresh);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return null;
}
