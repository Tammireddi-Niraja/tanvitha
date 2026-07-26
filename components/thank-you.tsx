"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles } from "@/components/sparkles"

/**
 * Thank You — Animation #20: Warm Radial Glow Reveal
 * Uses family-group.jpg (only place this image appears).
 */
export function ThankYou() {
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
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-gold/5 blur-3xl" />
      <Sparkles count={26} />

      <div className="relative mx-auto max-w-xl">
        {/* Portrait with Warm Radial Glow (#20) */}
        <div className="relative mx-auto w-48">
          <div className="absolute -inset-4 rounded-full bg-gold/15 blur-2xl" />
          <div
            className="absolute -inset-3 rounded-full border-2 border-dashed border-gold/30"
            style={{ animation: "gentle-pulse 5s ease-in-out infinite" }}
          />
          <div
            className="relative aspect-square overflow-hidden rounded-full border-4 border-white shadow-[0_20px_50px_-18px_var(--primary)]"
            style={{
              animation: visible ? "warm-glow 2s cubic-bezier(0.22,1,0.36,1) both" : "none",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/family-group.jpg"
              alt="A warm and loving family celebrating together"
              className="h-full w-full object-cover object-top"
              crossOrigin="anonymous"
            />
            <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-gold/30" />
          </div>
        </div>

        {/* Text */}
        <div
          className="mt-12"
          style={{
            animation: visible ? "fade-rise 1s cubic-bezier(0.22,1,0.36,1) 0.8s both" : "none",
            opacity: visible ? undefined : 0,
          }}
        >
          <div className="mb-4 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
            <span className="text-gold text-sm">✦ ✦ ✦</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
          </div>

          <p className="font-sans text-sm uppercase tracking-[0.35em] text-primary/70">from our hearts</p>
          <h2 className="mt-3 font-serif text-5xl font-bold text-foreground sm:text-6xl">Thank You</h2>
          <p className="mt-6 font-sans leading-relaxed text-muted-foreground text-pretty">
            Thank you for making Tanvitha&apos;s special day even more memorable with your love, blessings, and presence.
            Your warmth means the world to our little princess and our family.
          </p>
          <p className="mt-6 font-serif text-2xl italic text-primary">With Love ❤️</p>

          <div className="mt-8 flex items-center justify-center gap-4 text-xl" aria-hidden="true">
            <span className="transition-transform duration-300 hover:scale-125">⭐</span>
            <span className="transition-transform duration-300 hover:scale-125">🌟</span>
            <span className="transition-transform duration-300 hover:scale-125">✨</span>
            <span className="transition-transform duration-300 hover:scale-125">💫</span>
            <span className="transition-transform duration-300 hover:scale-125">⭐</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="relative border-t border-gold/20 bg-gradient-to-b from-blush/40 to-background px-4 py-14 text-center">
      <div className="absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3">
        <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/50" />
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background border border-gold/30 text-gold text-xs">✦</span>
        <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/50" />
      </div>

      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-rose-500 font-serif text-2xl font-bold text-primary-foreground shadow-lg">
        T
      </div>
      <p className="mt-5 font-serif text-2xl font-semibold text-primary">Tanvitha</p>
      <p className="mt-2 font-sans text-sm text-muted-foreground">Made with Love for Tanvitha ❤️</p>
      <p className="mt-1 font-sans text-xs text-muted-foreground/60">© 2026 Tanvitha&apos;s Birthday</p>
    </footer>
  )
}
