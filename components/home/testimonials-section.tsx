"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  return (
    <section className="section-padding">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {testimonials.map((item) => (
          <motion.blockquote key={item.source} whileInView={{ opacity: [0, 1], y: [24, 0] }} viewport={{ once: true }} className="glass rounded-2xl p-6">
            <p className="text-lg leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
            <cite className="mt-6 block text-xs uppercase tracking-[0.2em] text-zinc-400">{item.source}</cite>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}

