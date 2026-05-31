"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.to(".float-card", {
        y: -20,
        repeat: -1,
        yoyo: true,
        duration: 2.8,
        stagger: 0.3,
        ease: "sine.inOut",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative flex min-h-screen items-center overflow-hidden section-padding">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#9f7aea33,transparent_35%),radial-gradient(circle_at_80%_40%,#ffffff1f,transparent_42%)]" />
      <div className="noise-overlay" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="hero-line mb-6 text-xs uppercase tracking-[0.3em] text-zinc-400">Archive Volume 08</p>
          <h1 className="display-font text-gradient hero-line text-5xl leading-[0.9] md:text-8xl">
            Fashion for
          </h1>
          <h1 className="display-font hero-line text-5xl leading-[0.9] md:text-8xl">Tomorrow’s Myth</h1>
          <p className="hero-line mt-8 max-w-xl text-zinc-300 md:text-lg">
            A cinematic streetwear universe where editorial storytelling, digital art, and premium silhouettes converge.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {["01 / Neon Dust", "02 / Obsidian Silk"].map((card) => (
            <motion.article key={card} whileHover={{ scale: 1.02 }} className="float-card glass rounded-2xl p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Featured</p>
              <p className="mt-4 text-lg">{card}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

