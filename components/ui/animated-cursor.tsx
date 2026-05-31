"use client";

import { motion } from "framer-motion";

export function AnimatedCursor() {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-6 top-6 z-[60] hidden h-3 w-3 rounded-full bg-violet-300/80 shadow-[0_0_24px_6px_rgba(167,139,250,0.55)] md:block"
      animate={{ y: [0, 10, 0], x: [0, 4, 0] }}
      transition={{ repeat: Number.POSITIVE_INFINITY, duration: 3, ease: "easeInOut" }}
    />
  );
}

