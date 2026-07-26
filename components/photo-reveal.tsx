"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles } from "@/components/sparkles"

type PhotoRevealProps = {
  src: string
  alt: string
  eyebrow: string
  title: string
  subtitle: string
  /** CSS object-position, e.g. "center 30%" — keeps the subject framed. */
  objectPosition?: string
  /** When true, renders a shorter section instead of a full 100vh page. */
  compact?: boolean
}

/**
 * A full-page (100vh) cinematic photo section. The image fades in from a
 * dreamy blur to crystal clarity with a slow ken-burns drift, then stays on
 * the page so it remains visible as you scroll all the way to the end.
 */
export function PhotoReveal({
  src,
  alt,
  eyebrow,
  title,
  subtitle,
  objectPosition = "center 35%",
  compact = false,
}: PhotoRevealProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [started, setStarted] = useState(false)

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
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`relative flex items-end justify-center overflow-hidden ${
        compact ? "h-[65vh] min-h-[460px]" : "min-h-screen"
      }`}
    >
      {/* full-bleed cinematic image */}
      <div className={`absolute inset-0 ${started ? "animate-photo-in" : "opacity-0"}`}>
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

      {/* stronger vignette + layered gradient for text legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: "inset 0 0 200px 60px rgba(0,0,0,0.45)" }}
      />

      {/* gold inset frame with corner accents */}
      <div className="pointer-events-none absolute inset-4 rounded-3xl border border-gold/40 sm:inset-6" />
      <div className="pointer-events-none absolute inset-6 rounded-2xl border border-white/15 sm:inset-8" />

      {/* Corner decorative accents */}
      <div className="pointer-events-none absolute left-6 top-6 h-12 w-12 border-l-2 border-t-2 border-gold/50 rounded-tl-xl sm:left-8 sm:top-8" />
      <div className="pointer-events-none absolute right-6 top-6 h-12 w-12 border-r-2 border-t-2 border-gold/50 rounded-tr-xl sm:right-8 sm:top-8" />
      <div className="pointer-events-none absolute bottom-6 left-6 h-12 w-12 border-b-2 border-l-2 border-gold/50 rounded-bl-xl sm:bottom-8 sm:left-8" />
      <div className="pointer-events-none absolute bottom-6 right-6 h-12 w-12 border-b-2 border-r-2 border-gold/50 rounded-br-xl sm:bottom-8 sm:right-8" />

      <Sparkles count={22} />

      {/* caption */}
      <div
        className="relative z-10 mb-20 max-w-2xl px-6 text-center"
        style={{
          animation: started ? "fade-rise 1.1s cubic-bezier(0.22,1,0.36,1) 1.4s both" : "none",
          opacity: started ? undefined : 0,
        }}
      >
        {/* decorative stars above text */}
        <div className="mb-4 flex items-center justify-center gap-2" aria-hidden="true">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/70" />
          <span className="text-gold text-sm">✦</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/70" />
        </div>

        <p className="font-sans text-xs uppercase tracking-[0.45em] text-gold sm:text-sm">{eyebrow}</p>
        <h2 className="mt-3 font-serif text-5xl font-bold text-white text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:text-7xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-md font-serif text-lg italic leading-relaxed text-white/90 text-pretty drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)] sm:text-xl">
          {subtitle}
        </p>

        {/* elegant ornamental divider */}
        <div className="relative mx-auto mt-6 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-gradient-to-r from-transparent via-gold/80 to-gold/80" />
          <span className="text-gold text-xs" aria-hidden="true">❤</span>
          <span className="h-px w-16 bg-gradient-to-l from-transparent via-gold/80 to-gold/80" />
        </div>
      </div>

      {/* scroll cue with animated pulse */}
      <div
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1"
        aria-hidden="true"
      >
        <span className="font-sans text-[0.6rem] uppercase tracking-[0.3em] text-white/50">scroll</span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="animate-soft-float text-white/60"
        >
          <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  )
}
