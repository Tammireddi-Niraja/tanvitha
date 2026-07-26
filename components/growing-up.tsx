"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Each year card uses a UNIQUE animation — never repeated.
 * Animations #14–#17 from the master list.
 */
const years = [
  {
    emoji: "👶",
    age: "Age 1",
    src: "/images/age-1.jpg",
    alt: "A happy baby girl with bright eyes in a soft pink onesie",
    text: "The year our little angel arrived and turned our world into pure magic. Every smile and giggle was a treasure.",
    animation: "magazine-reveal",   // #14 — Luxury Magazine Reveal
    duration: "1.2s",
  },
  {
    emoji: "🎂",
    age: "Age 2",
    src: "/images/age-2.jpg",
    alt: "A curious toddler girl in a floral dress taking her first steps in a garden",
    text: "She began to walk, talk, and explore the world with the most curious eyes. Every step filled our hearts with pride.",
    animation: "golden-particle",   // #15 — Soft Golden Particle Reveal
    duration: "1.3s",
  },
  {
    emoji: "🌸",
    age: "Age 3",
    src: "/images/age-3.jpg",
    alt: "A joyful little girl in a pink dress dancing in a sunny garden",
    text: "The age of endless questions and beautiful discoveries. She danced, sang, and painted our lives with vibrant colors.",
    animation: "crossfade-motion",  // #16 — Elegant Crossfade with Motion
    duration: "1.4s",
  },
  {
    emoji: "👑",
    age: "Age 4",
    src: "/images/age-4.jpg",
    alt: "A beautiful little girl celebrating her fourth birthday",
    text: "Our little princess has grown into the most wonderful, kind, and loving child. Today we celebrate four magical years.",
    animation: "cinematic-zoom",    // #17 — Premium Cinematic Zoom
    duration: "1.5s",
  },
]

function YearCard({ y, index }: { y: typeof years[0]; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null)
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
    <article
      ref={ref}
      className="group relative overflow-hidden rounded-3xl border border-gold/20 bg-card shadow-[0_20px_50px_-25px_var(--primary)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_var(--primary)]"
      style={{
        animation: visible
          ? `${y.animation} ${y.duration} cubic-bezier(0.22,1,0.36,1) ${index * 150}ms both`
          : "none",
        opacity: visible ? undefined : 0,
      }}
    >
      {/* Glowing border on hover */}
      <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-gold/30 via-transparent to-primary/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative aspect-[3/4] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={y.src}
          alt={y.alt}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
          crossOrigin="anonymous"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Age badge */}
        <span className="absolute right-4 top-4 rounded-full bg-primary/90 px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-widest text-primary-foreground shadow-lg backdrop-blur-sm">
          {y.age}
        </span>

        {/* Emoji badge */}
        <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl shadow-md backdrop-blur-sm">
          {y.emoji}
        </span>
      </div>

      <div className="relative p-6 text-center">
        <div className="absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-card border border-gold/30 text-sm shadow-sm">✦</span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold/60" />
        </div>
        <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground text-pretty">{y.text}</p>
      </div>
    </article>
  )
}

export function GrowingUp() {
  return (
    <section className="relative px-4 py-28">
      <div className="pointer-events-none absolute left-0 top-0 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-gold/5 blur-3xl" />

      <header className="mx-auto mb-16 max-w-2xl text-center">
        <div className="mb-4 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-gold text-sm">✦ ✦ ✦</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
        </div>
        <p className="font-sans text-sm uppercase tracking-[0.35em] text-primary/70">her beautiful</p>
        <h2 className="mt-3 font-serif text-5xl font-bold text-foreground sm:text-6xl">Growing Up</h2>
        <p className="mx-auto mt-4 max-w-sm font-sans text-sm leading-relaxed text-muted-foreground">
          Four magical years of love, laughter, and unforgettable moments
        </p>
        <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </header>

      <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-2">
        {years.map((y, i) => (
          <YearCard key={y.age} y={y} index={i} />
        ))}
      </div>
    </section>
  )
}
