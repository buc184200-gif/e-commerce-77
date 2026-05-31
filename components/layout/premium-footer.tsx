import Link from "next/link";

export function PremiumFooter() {
  return (
    <footer className="section-padding border-t border-white/10 bg-black/40">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
        <div>
          <p className="display-font text-3xl md:text-5xl">ENTER THE NEXT DROP</p>
          <p className="mt-4 max-w-md text-zinc-400">Fashion archive culture curated with cinematic precision.</p>
        </div>
        <div className="flex items-end justify-start gap-6 text-sm uppercase tracking-[0.15em] text-zinc-400 md:justify-end">
          <Link href="/">Instagram</Link>
          <Link href="/">Behance</Link>
          <Link href="/">Threads</Link>
        </div>
      </div>
    </footer>
  );
}

