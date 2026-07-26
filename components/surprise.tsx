"use client"

import { useState } from "react"
import { Sparkles } from "@/components/sparkles"

export function Surprise() {
  const [open, setOpen] = useState(false)

  return (
    <section className="relative overflow-hidden px-4 py-28 text-center">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      <Sparkles count={24} />

      <header className="mx-auto mb-14 max-w-2xl">
        <div className="mb-4 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-gold text-sm">✦ ✦ ✦</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
        </div>
        <p className="font-sans text-sm uppercase tracking-[0.35em] text-primary/70">a special</p>
        <h2 className="mt-3 font-serif text-5xl font-bold text-foreground sm:text-6xl">
          Surprise! <span aria-hidden="true">🎁</span>
        </h2>
        <p className="mx-auto mt-4 max-w-sm font-sans text-sm leading-relaxed text-muted-foreground">
          Tap the gift box below to unwrap a special message
        </p>
        <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </header>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="group relative mx-auto flex h-48 w-48 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-rose-500 text-primary-foreground shadow-[0_20px_50px_-15px_var(--primary)] transition-all duration-500 hover:scale-105 hover:shadow-[0_30px_60px_-15px_var(--primary)]"
      >
        {/* Inner decorative border */}
        <span className="absolute inset-2.5 rounded-2xl border border-dashed border-primary-foreground/30" />

        {/* Glow pulse behind button */}
        <span
          className="absolute -inset-4 rounded-3xl bg-primary/20 blur-xl"
          style={{ animation: "gentle-pulse 3s ease-in-out infinite" }}
        />

        <span className="relative text-5xl transition-transform duration-500 group-hover:scale-110" aria-hidden="true">
          {open ? "🎉" : "🎁"}
        </span>
        <span className="relative mt-3 font-sans text-xs font-bold uppercase tracking-widest">
          {open ? "Yay!" : "Tap to open ✨"}
        </span>
      </button>

      {open && (
        <div className="animate-fade-rise mx-auto mt-12 max-w-md rounded-3xl border border-gold/30 bg-card/95 p-10 shadow-[0_20px_50px_-20px_var(--primary)] backdrop-blur">
          {/* Decorative top accent */}
          <div className="mb-6 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/60" />
            <span className="text-gold text-lg">🎂</span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/60" />
          </div>

          <p className="font-serif text-2xl font-semibold text-primary">
            Happy Birthday, Tanvitha!
          </p>
          <p className="mt-4 font-sans leading-relaxed text-muted-foreground">
            May your fourth year sparkle with laughter, cake, and endless love. We can&apos;t wait to celebrate every
            magical moment with you!
          </p>

          <div className="mt-6 flex items-center justify-center gap-2 text-2xl" aria-hidden="true">
            <span>🎂</span>
            <span>🎈</span>
            <span>🎉</span>
            <span>💝</span>
            <span>🌟</span>
          </div>
        </div>
      )}
    </section>
  )
}
