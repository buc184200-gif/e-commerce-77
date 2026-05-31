"use client";

import Image from "next/image";
import { horizontalLooks } from "@/lib/data";

export function HorizontalShowcase() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl">
        <p className="mb-8 text-xs uppercase tracking-[0.3em] text-zinc-400">Runway Motionboard</p>
        <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
          {horizontalLooks.map((src, index) => (
            <article key={src} className="group relative h-[420px] min-w-[82vw] snap-start overflow-hidden rounded-3xl md:min-w-[35vw]">
              <Image src={src} alt={`Look ${index + 1}`} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <p className="absolute bottom-5 left-5 text-sm tracking-[0.2em]">LOOK {String(index + 1).padStart(2, "0")}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

