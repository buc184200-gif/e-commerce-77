"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { featuredCollections } from "@/lib/data";

export function FeaturedCollections() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl">
        <h2 className="display-font text-4xl md:text-6xl">Featured Collections</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredCollections.map((item) => (
            <motion.article key={item.title} whileHover={{ y: -8 }} className="glass group overflow-hidden rounded-2xl">
              <div className="relative h-80 overflow-hidden">
                <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-zinc-400">{item.season}</p>
                <p className="mt-2 text-xl">{item.title}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

