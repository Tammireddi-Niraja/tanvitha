"use client"

import { Sparkles } from "@/components/sparkles"
import { useEffect, useRef, useState } from "react"

/**
 * Birthday Hero — Animation #13: Depth-of-Field Focus Pull
 * Uses age-4.jpg (only place this image appears).
 */
export function BirthdayHero() {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative overflow-hidden px-4 py-28 text-center">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/8 blur-3xl" />
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-gold/8 blur-3xl" />

      <Sparkles count={22} />

      <div className="relative mx-auto max-w-md">
        <div className="relative mx-auto w-56 sm:w-64">
          {/* Multi-layered glow */}
          <div className="absolute -inset-6 rounded-full bg-primary/15 blur-3xl" />
          <div className="absolute -inset-3 rounded-full bg-gold/10 blur-xl" />

          {/* Decorative ring */}
          <div
            className="absolute -inset-5 rounded-full border-2 border-dashed border-gold/40"
            style={{ animation: "gentle-pulse 5s ease-in-out infinite" }}
          />

          {/* Portrait with Focus Pull animation (#13) */}
          <div
            className="relative aspect-square overflow-hidden rounded-full border-4 border-white shadow-[0_25px_60px_-20px_var(--primary)]"
            style={{
              animation: visible ? "focus-pull 2s cubic-bezier(0.22,1,0.36,1) both" : "none",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/age-4.jpg"
              alt="Tanvitha, the birthday girl, smiling radiantly"
              className="h-full w-full object-cover object-top"
              crossOrigin="anonymous"
            />
            <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-gold/30" />
          </div>

          {/* Age badge */}
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-gold to-amber-400 px-6 py-2 font-sans text-xs font-bold uppercase tracking-widest text-white shadow-lg">
            4 Years Young
          </span>

          {/* Floating decorations */}
          <span className="absolute -left-8 top-4 animate-soft-float text-2xl" aria-hidden="true">💛</span>
          <span
            className="absolute -right-8 bottom-10 text-2xl"
            style={{ animation: "soft-float 4.5s ease-in-out 0.6s infinite" }}
            aria-hidden="true"
          >🎀</span>
        </div>

        {/* Text content */}
        <div
          className="mt-16"
          style={{
            animation: visible ? "fade-rise 1s cubic-bezier(0.22,1,0.36,1) 0.8s both" : "none",
            opacity: visible ? undefined : 0,
          }}
        >
          <div className="mb-3 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
            <span className="text-gold text-sm">✦</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
          </div>

          <p className="font-sans text-sm uppercase tracking-[0.35em] text-primary/70">Happy 4th Birthday</p>
          <h2 className="mt-2 font-serif text-6xl font-bold text-primary sm:text-7xl">Tanvitha</h2>
          <p className="mt-4 font-serif text-xl italic text-muted-foreground text-balance">
            &ldquo;A little princess who fills every heart with love.&rdquo;
          </p>

          <div className="mt-8 flex items-center justify-center gap-4 text-2xl" aria-hidden="true">
            <span className="transition-transform duration-300 hover:scale-125">❤️</span>
            <span className="transition-transform duration-300 hover:scale-125">🌸</span>
            <span className="transition-transform duration-300 hover:scale-125">✨</span>
            <span className="transition-transform duration-300 hover:scale-125">💛</span>
            <span className="transition-transform duration-300 hover:scale-125">🌺</span>
          </div>
        </div>
      </div>
    </section>
  )
}
