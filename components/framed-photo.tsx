"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles } from "@/components/sparkles"

type FramedPhotoProps = {
  src: string
  alt: string
  eyebrow: string
  title: string
  subtitle: string
  /** CSS object-position, e.g. "center 30%" */
  objectPosition?: string
  /** Mirror layout — photo on right, text on left */
  reverse?: boolean
  /** Unique animation keyframe name for this instance */
  animationName?: string
}

/**
 * A beautifully framed half-page photo section. Instead of a full-bleed
 * background image, the photo sits inside an elegant frame with decorative
 * corners, while the text appears beside/below it.
 */
export function FramedPhoto({
  src,
  alt,
  eyebrow,
  title,
  subtitle,
  objectPosition = "top",
  reverse = false,
  animationName = "parallax-drift",
}: FramedPhotoProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-4 py-20 sm:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/4 blur-3xl" />

      <Sparkles count={16} />

      <div
        className={`relative mx-auto flex max-w-5xl flex-col items-center gap-10 lg:gap-16 ${
          reverse ? "lg:flex-row-reverse" : "lg:flex-row"
        }`}
      >
        {/* ---- Framed Photo ---- */}
        <div
          className="relative w-full max-w-lg shrink-0 lg:w-[55%]"
          style={{
            animation: visible
              ? `${animationName} 1.6s cubic-bezier(0.22,1,0.36,1) 0.2s both`
              : "none",
            opacity: visible ? undefined : 0,
          }}
        >
          {/* Outer soft glow */}
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/10 via-gold/8 to-transparent blur-2xl" />

          {/* Corner decorative brackets */}
          <div className="pointer-events-none absolute -left-2 -top-2 h-12 w-12 border-l-2 border-t-2 border-gold/50 rounded-tl-xl" />
          <div className="pointer-events-none absolute -right-2 -top-2 h-12 w-12 border-r-2 border-t-2 border-gold/50 rounded-tr-xl" />
          <div className="pointer-events-none absolute -bottom-2 -left-2 h-12 w-12 border-b-2 border-l-2 border-gold/50 rounded-bl-xl" />
          <div className="pointer-events-none absolute -bottom-2 -right-2 h-12 w-12 border-b-2 border-r-2 border-gold/50 rounded-br-xl" />

          {/* Photo container */}
          <div className="group relative overflow-hidden rounded-2xl border-2 border-gold/25 shadow-[0_25px_55px_-20px_var(--primary)]">
            <div className="framed-ken-burns aspect-[3/4]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src || "/placeholder.svg"}
                alt={alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ objectPosition }}
                crossOrigin="anonymous"
              />
            </div>

            {/* Cinematic overlay gradients */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-black/5" />

            {/* Inner gold frame accent */}
            <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-gold/15" />
          </div>
        </div>

        {/* ---- Text Content ---- */}
        <div
          className="relative w-full text-center lg:w-[45%] lg:text-left"
          style={{
            animation: visible
              ? `fade-rise 1s cubic-bezier(0.22,1,0.36,1) 0.8s both`
              : "none",
            opacity: visible ? undefined : 0,
          }}
        >
          {/* Decorative ornament */}
          <div className={`mb-5 flex items-center gap-3 ${reverse ? "lg:justify-end" : "lg:justify-start"} justify-center`} aria-hidden="true">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/60" />
            <span className="text-gold text-sm">✦</span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/60" />
          </div>

          <p className="font-sans text-xs uppercase tracking-[0.4em] text-primary/60 sm:text-sm">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          <p className="mt-4 font-serif text-lg italic leading-relaxed text-muted-foreground text-pretty sm:text-xl">
            {subtitle}
          </p>

          {/* Bottom ornament */}
          <div className={`mt-6 flex items-center gap-3 ${reverse ? "lg:justify-end" : "lg:justify-start"} justify-center`} aria-hidden="true">
            <span className="h-px w-14 bg-gradient-to-r from-transparent via-gold/70 to-gold/70" />
            <span className="text-primary text-sm">❤</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent via-gold/70 to-gold/70" />
          </div>
        </div>
      </div>
    </section>
  )
}
