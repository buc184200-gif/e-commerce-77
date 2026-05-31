import Link from "next/link";

export function CtaSection() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-6xl rounded-3xl border border-violet-400/30 bg-gradient-to-br from-violet-500/20 via-white/5 to-transparent p-8 md:p-16">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-300">Private Access</p>
        <h3 className="display-font mt-4 max-w-3xl text-4xl leading-tight md:text-6xl">Become part of the next editorial drop.</h3>
        <Link href="/contact" className="mt-8 inline-flex rounded-full border border-white/20 px-7 py-3 text-sm uppercase tracking-[0.2em] transition hover:bg-white hover:text-black">
          Request Invite
        </Link>
      </div>
    </section>
  );
}

