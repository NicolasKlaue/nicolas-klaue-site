"use client";

import { MotionConfig } from "framer-motion";

/** Visitors who ask their system for less motion get fades without movement. */
export default function Motion({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
