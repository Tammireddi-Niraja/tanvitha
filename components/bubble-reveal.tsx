"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles } from "@/components/sparkles"

type Memory = {
  src: string
  alt: string
  caption: string
}

const memories: Memory[] = [
  {
    src: "/images/family-group.jpg",
    alt: "A warm and loving family gathered together, celebrating in a decorated home",
    caption: "Our Whole World",
  },
  {
    src: "/images/age-4.jpg",
    alt: "Tanvitha wearing a princess crown, smiling radiantly",
    caption: "Our Little Princess",
  },
  {
    src: "/images/memory-firststeps.png",
    alt: "A baby girl taking her first tentative steps in a sunlit room",
    caption: "First Steps",
  },
  {
    src: "/images/memory-cake.png",
    alt: "A young girl blowing out birthday candles, making a wish",
    caption: "Make a Wish",
  },
  {
    src: "/images/age-3.jpg",
    alt: "A joyful little girl twirling and dancing in a sunny garden",
    caption: "Dance of Joy",
  },
  {
    src: "/images/memory-garden.png",
    alt: "A little girl chasing butterflies in a golden garden",
    caption: "Garden Wonder",
  },
]

const STAGGER = 900 // ms between each bubble starting

export function BubbleReveal() {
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
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden px-4 py-24 sm:py-28">
      <Sparkles count={30} />

      <header className="relative mx-auto mb-16 max-w-2xl text-center">
        <p className="font-sans text-sm uppercase tracking-[0.35em] text-primary/70">memories floating into view</p>
        <h2 className="mt-3 font-serif text-4xl font-bold text-foreground sm:text-5xl">Bubbles of Love</h2>
        <p className="mt-4 font-sans leading-relaxed text-muted-foreground">
          Watch as each cherished memory drifts down inside a magical, glowing bubble.
        </p>
      </header>

      <div className="relative mx-auto grid max-w-5xl grid-cols-2 justify-items-center gap-x-6 gap-y-14 sm:gap-y-20 md:grid-cols-3">
        {memories.map((memory, i) => (
          <Bubble key={memory.src} memory={memory} index={i} started={started} />
        ))}
      </div>
    </section>
  )
}

function Bubble({ memory, index, started }: { memory: Memory; index: number; started: boolean }) {
  const delay = index * STAGGER

  return (
    <figure className="flex flex-col items-center">
      <div
        className="group relative aspect-square w-36 sm:w-44 md:w-48"
        style={{
          animation: started ? `bubble-float-in 3.4s cubic-bezier(0.34, 1.2, 0.46, 1) ${delay}ms both` : "none",
          opacity: started ? undefined : 0,
        }}
      >
        {/* glowing bubble halo */}
        <div className="absolute -inset-3 rounded-full bg-primary/20 blur-2xl" />

        {/* glass bubble */}
        <div className="relative h-full w-full overflow-hidden rounded-full border border-white/60 shadow-[0_20px_45px_-15px_var(--primary),inset_0_0_30px_rgba(255,255,255,0.35)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={memory.src || "/placeholder.svg"}
            alt={memory.alt}
            className="h-full w-full object-cover"
            crossOrigin="anonymous"
          />

          {/* realistic glass reflections */}
          <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/45 via-transparent to-transparent" />
          <div
            className="pointer-events-none absolute left-[14%] top-[10%] h-1/3 w-1/4 rounded-full bg-white/70 blur-md"
            style={{ animation: `bubble-sheen 6s ease-in-out ${index * 0.4}s infinite` }}
          />
          <div className="pointer-events-none absolute bottom-[14%] right-[16%] h-3 w-3 rounded-full bg-white/80 blur-[1px]" />
          {/* subtle rim light */}
          <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-gold/40" />
        </div>
      </div>

      <figcaption
        className="mt-5 font-serif text-lg italic text-foreground"
        style={{
          animation: started ? `fade-rise 1s ease-out ${delay + 2600}ms both` : "none",
          opacity: started ? undefined : 0,
        }}
      >
        {memory.caption}
      </figcaption>
    </figure>
  )
}
