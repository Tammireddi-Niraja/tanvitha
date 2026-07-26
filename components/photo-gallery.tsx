"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles } from "@/components/sparkles"

/**
 * Photo Gallery — uses only 2 unique images with unique animations.
 * Animations #18–#19 from the master list.
 */
const photos = [
  {
    src: "/images/image-9.jpg",
    alt: "A beautiful birthday celebration moment",
    caption: "Celebration Time",
    animation: "volumetric-push",   // #18 — Slow Push-In with Volumetric Light
    duration: "1.6s",
  },
  {
    src: "/images/image-10.jpg",
    alt: "A heartwarming family moment together",
    caption: "Together Always",
    animation: "orbit-camera",      // #19 — Gentle Orbit Camera
    duration: "1.7s",
  },
]

function GalleryImage({ photo, index }: { photo: typeof photos[0]; index: number }) {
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
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl border border-gold/20 shadow-[0_20px_50px_-20px_var(--primary)]"
      style={{
        animation: visible
          ? `${photo.animation} ${photo.duration} cubic-bezier(0.22,1,0.36,1) both`
          : "none",
        opacity: visible ? undefined : 0,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={photo.alt}
        className="aspect-[3/4] h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
        crossOrigin="anonymous"
      />

      {/* Hover caption */}
      <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100">
        <p className="w-full p-4 text-center font-serif text-sm font-semibold text-white drop-shadow-lg">
          {photo.caption}
        </p>
      </div>

      {/* Gold ring on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-gold/0 transition-all duration-500 group-hover:ring-gold/40" />
      <div className="pointer-events-none absolute inset-2 rounded-xl border border-gold/10" />
    </div>
  )
}

export function PhotoGallery() {
  return (
    <section className="relative overflow-hidden px-4 py-28">
      <Sparkles count={18} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />

      <header className="mx-auto mb-16 max-w-2xl text-center">
        <div className="mb-4 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-gold text-sm">✦ ✦ ✦</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
        </div>
        <p className="font-sans text-sm uppercase tracking-[0.35em] text-primary/70">precious moments</p>
        <h2 className="mt-3 font-serif text-5xl font-bold text-foreground sm:text-6xl">
          Photo Gallery <span aria-hidden="true">🌸</span>
        </h2>
        <p className="mx-auto mt-4 max-w-sm font-sans text-sm leading-relaxed text-muted-foreground">
          Every picture tells a story of love, laughter, and cherished memories
        </p>
        <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </header>

      <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-2">
        {photos.map((p, i) => (
          <GalleryImage key={p.src} photo={p} index={i} />
        ))}
      </div>
    </section>
  )
}
