"use client"

import { useEffect, useMemo, useRef, useState } from "react"

type Bubble = {
  id: number
  top: number
  left: number
  size: number
  delay: number
  duration: number
  drift: number
}

/**
 * A cinematic "bubble ripple" reveal. The portrait starts hidden and is
 * uncovered by a soft circular mask that expands outward like ripples in
 * water, while hundreds of glowing translucent bubbles and golden bokeh
 * particles float and spread across the screen.
 */
export function BubblePortrait({
  src,
  alt,
  eyebrow,
  title,
  subtitle,
  objectPosition = "center 30%",
}: {
  src: string
  alt: string
  eyebrow: string
  title: string
  subtitle: string
  objectPosition?: string
}) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [started, setStarted] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Glowing bubbles that float and spread outward, generated on the client
  // only to avoid hydration mismatches.
  const bubbles = useMemo<Bubble[]>(() => {
    if (!mounted) return []
    return Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: 8 + Math.random() * 46,
      delay: Math.random() * 1.6,
      duration: 5 + Math.random() * 6,
      drift: (Math.random() - 0.5) * 120,
    }))
  }, [mounted])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-end justify-center overflow-hidden bg-foreground"
    >
      {/* portrait revealed by an expanding circular ripple mask */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: started ? 1 : 0,
          WebkitMaskImage: "radial-gradient(circle at center, #000 0%, #000 55%, transparent 72%)",
          maskImage: "radial-gradient(circle at center, #000 0%, #000 55%, transparent 72%)",
          WebkitMaskSize: started ? "300% 300%" : "0% 0%",
          maskSize: started ? "300% 300%" : "0% 0%",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          transition: "mask-size 3.2s cubic-bezier(0.22,1,0.36,1), -webkit-mask-size 3.2s cubic-bezier(0.22,1,0.36,1), opacity 0.8s ease",
        }}
      >
        <div className={`h-full w-full ${started ? "animate-ken-burns" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src || "/placeholder.svg"}
            alt={alt}
            className="h-full w-full object-cover"
            style={{ objectPosition }}
            crossOrigin="anonymous"
          />
        </div>
      </div>

      {/* warm golden light wash + vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-foreground/40" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: "inset 0 0 220px 60px rgba(0,0,0,0.5)" }}
      />

      {/* floating glowing bubbles + golden bokeh */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {bubbles.map((b) => (
          <span
            key={b.id}
            className="absolute rounded-full"
            style={
              {
                top: `${b.top}%`,
                left: `${b.left}%`,
                width: `${b.size}px`,
                height: `${b.size}px`,
                background:
                  "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.9) 0%, rgba(255,240,200,0.35) 35%, rgba(212,175,110,0.12) 60%, transparent 72%)",
                boxShadow: "0 0 14px 2px rgba(255,225,170,0.35), inset 0 0 8px 1px rgba(255,255,255,0.55)",
                border: "1px solid rgba(255,255,255,0.35)",
                opacity: started ? undefined : 0,
                animation: started
                  ? `bubble-rise ${b.duration}s ease-in-out ${b.delay}s infinite`
                  : "none",
                "--drift": `${b.drift}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* gold inset frames */}
      <div className="pointer-events-none absolute inset-4 rounded-3xl border border-gold/50 sm:inset-6" />
      <div className="pointer-events-none absolute inset-6 rounded-2xl border border-white/20 sm:inset-8" />

      {/* caption */}
      <div
        className="relative z-10 mb-16 max-w-2xl px-6 text-center"
        style={{
          animation: started ? "fade-rise 1.2s cubic-bezier(0.22,1,0.36,1) 2s both" : "none",
          opacity: started ? undefined : 0,
        }}
      >
        <p className="font-sans text-xs uppercase tracking-[0.4em] text-gold sm:text-sm">{eyebrow}</p>
        <h2 className="mt-3 font-serif text-4xl font-bold text-white text-balance drop-shadow-lg sm:text-6xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-md font-serif text-lg italic leading-relaxed text-white/90 text-pretty drop-shadow sm:text-xl">
          {subtitle}
        </p>
        <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>
    </section>
  )
}
