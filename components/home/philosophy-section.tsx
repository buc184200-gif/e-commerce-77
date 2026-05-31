"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".phi-block", {
        opacity: 0,
        y: 60,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 75%",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="section-padding">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
        <p className="phi-block display-font text-4xl leading-tight md:text-6xl">Our philosophy is crafted in silence, then staged in motion.</p>
        <div className="space-y-5 text-zinc-300">
          <p className="phi-block">Every drop is treated as an archive piece, balancing raw street codes with controlled luxury forms.</p>
          <p className="phi-block">We shape immersive digital chapters where garments feel alive before they are worn.</p>
        </div>
      </div>
    </section>
  );
}

