"use client";

import { motion } from "framer-motion";

export function MarqueeStrip() {
  const content = " NOCTRA ATELIER  •  FUTURE STREET COUTURE  •  EDITORIAL ARCHIVE  • ";

  return (
    <section className="overflow-hidden border-y border-white/10 py-6">
      <motion.div
        className="display-font whitespace-nowrap text-3xl tracking-[0.22em] text-zinc-200 md:text-5xl"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 16, ease: "linear" }}
      >
        {content.repeat(8)}
      </motion.div>
    </section>
  );
}

