"use client"

import { Sparkles } from "@/components/sparkles"

export function InvitationSeal({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      {/* soft glowing backdrop */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      <Sparkles count={30} />

      <p className="animate-fade-rise font-sans text-sm uppercase tracking-[0.4em] text-primary/70">
        A Special Invitation
      </p>
      <h1
        className="animate-fade-rise mt-2 font-serif text-4xl font-bold tracking-[0.12em] text-foreground sm:text-5xl"
        style={{ animationDelay: "0.1s" }}
      >
        You&apos;re Invited
      </h1>

      {/* framed portrait of the birthday girl */}
      <div className="animate-fade-rise relative mt-10" style={{ animationDelay: "0.2s" }}>
        {/* rotating dashed halo */}
        <span
          className="absolute -inset-4 rounded-full border-2 border-dashed border-gold/60"
          style={{ animation: "gentle-pulse 4s ease-in-out infinite" }}
        />
        <span className="absolute -inset-2 rounded-full bg-primary/20 blur-xl" />
        <div className="relative h-52 w-52 overflow-hidden rounded-full border-4 border-card shadow-[0_20px_50px_-15px_var(--primary)] sm:h-60 sm:w-60">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/tanvitha-red-beach.jpg"
            alt="Tanvitha, the birthday girl, in a red dress"
            className="h-full w-full object-cover"
            style={{ objectPosition: "center 30%" }}
            crossOrigin="anonymous"
          />
          <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-gold/40" />
        </div>
        {/* floating hearts */}
        <span className="absolute -left-6 top-6 animate-soft-float text-2xl" aria-hidden="true">
          💛
        </span>
        <span
          className="absolute -right-6 bottom-8 text-2xl"
          style={{ animation: "soft-float 4.5s ease-in-out 0.6s infinite" }}
          aria-hidden="true"
        >
          🎀
        </span>
      </div>

      <p
        className="animate-fade-rise mt-8 font-serif text-3xl font-semibold text-primary sm:text-4xl"
        style={{ animationDelay: "0.3s" }}
      >
        Tanvitha
      </p>
      <p
        className="animate-fade-rise font-sans text-xs uppercase tracking-[0.35em] text-gold"
        style={{ animationDelay: "0.35s" }}
      >
        turns 4 &middot; 27 July
      </p>

      <button
        type="button"
        onClick={onOpen}
        aria-label="Click the seal to open the invitation"
        className="group relative mt-10 flex h-32 w-32 items-center justify-center rounded-full outline-none sm:h-36 sm:w-36"
      >
        <span
          className="absolute inset-0 rounded-full bg-primary/25 blur-xl"
          style={{ animation: "gentle-pulse 3s ease-in-out infinite" }}
        />
        <span className="absolute inset-2 rounded-full border-2 border-dashed border-gold/70 transition-transform duration-700 group-hover:rotate-45" />
        <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary shadow-[0_10px_30px_-8px_var(--primary)] transition-transform duration-300 group-hover:scale-105 sm:h-28 sm:w-28">
          <span className="absolute inset-1.5 rounded-full border border-primary-foreground/30" />
          <span className="font-serif text-4xl font-bold text-primary-foreground">T</span>
        </span>
      </button>

      <p
        className="mt-6 font-sans text-xs uppercase tracking-[0.35em] text-gold"
        style={{ animation: "soft-float 4s ease-in-out infinite" }}
      >
        ✦ Tap the seal to open ✦
      </p>
      <p className="mt-3 font-serif text-lg italic text-muted-foreground">with love &amp; joy</p>
    </section>
  )
}
