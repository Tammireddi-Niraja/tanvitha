"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles } from "@/components/sparkles"

/**
 * Each showcase item uses a UNIQUE animation — never repeated.
 * Animations #7–#12 from the master list.
 */
type ShowcaseItem = {
  src: string
  alt: string
  caption: string
  subtitle: string
  description: string
  animation: string
  duration: string
  reverse?: boolean
}

const showcaseItems: ShowcaseItem[] = [
  {
    src: "/images/image-2.jpg",
    alt: "A beautiful birthday celebration moment",
    caption: "Precious Moments",
    subtitle: "Every celebration becomes a treasured memory that we hold dear",
    description: "From the sparkle in her eyes when she saw her first birthday cake to the joyful claps that filled the room — these are the moments we live for. Every celebration with our little angel reminds us how blessed we are to watch her grow.",
    animation: "radial-reveal",    // #7
    duration: "1.6s",
  },
  {
    src: "/images/image-3.jpg",
    alt: "A candid moment full of joy and laughter",
    caption: "Pure Joy",
    subtitle: "Laughter that echoes through our hearts and fills our home",
    description: "Her laughter is the sweetest melody we have ever heard. Whether she is playing with her toys, running around the house, or simply being her adorable self — every giggle and every smile lights up our world in ways words cannot describe.",
    animation: "glass-morph",      // #8
    duration: "1.8s",
    reverse: true,
  },
  {
    src: "/images/image-4.jpg",
    alt: "A heartfelt family gathering moment",
    caption: "Together Forever",
    subtitle: "The bonds that make us whole and give us strength",
    description: "Family is everything. In every photograph, in every shared meal, in every bedtime story — we see the love that binds us together. She has taught us that the greatest gift in life is not what we have, but who we have beside us.",
    animation: "tilt-reveal",      // #9
    duration: "1.5s",
  },
  {
    src: "/images/image-5.jpg",
    alt: "A magical birthday party scene",
    caption: "Magic Unfolds",
    subtitle: "Where dreams and reality dance together in perfect harmony",
    description: "Every day with her feels like a fairy tale. From her first steps to her first words, from her curious questions to her wild imagination — she turns ordinary moments into extraordinary memories. Our little dreamer makes magic happen wherever she goes.",
    animation: "film-fade",        // #10
    duration: "2s",
    reverse: true,
  },
  {
    src: "/images/image-6.jpg",
    alt: "A tender and loving family moment",
    caption: "Tender Love",
    subtitle: "In the gentle embrace of those who love you most",
    description: "There is nothing more beautiful than a child wrapped in love. Every hug, every kiss on the forehead, every whispered goodnight — these are the tender moments that shape her world. She knows she is loved beyond measure, and that love will carry her through life.",
    animation: "dust-float-in",    // #11
    duration: "1.7s",
  },
  {
    src: "/images/image-7.jpg",
    alt: "A beautiful candid portrait filled with warmth",
    caption: "Golden Hour",
    subtitle: "Bathed in the warm light of love and innocence",
    description: "Some moments are so beautiful they seem to glow from within. This is one of those golden moments — a perfect snapshot of childhood innocence, of pure happiness, of a little girl who has captured the hearts of everyone around her. Our sunshine, our golden girl.",
    animation: "ripple-expand",    // #12
    duration: "1.8s",
    reverse: true,
  },
]

function ShowcaseSlide({ item, index }: { item: ShowcaseItem; index: number }) {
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
      className={`relative flex flex-col items-center gap-10 lg:gap-14 ${
        item.reverse ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      {/* Photo with unique animation */}
      <div
        className="relative w-full max-w-lg shrink-0 lg:w-[55%]"
        style={{
          animation: visible
            ? `${item.animation} ${item.duration} cubic-bezier(0.22,1,0.36,1) both`
            : "none",
          opacity: visible ? undefined : 0,
        }}
      >
        {/* Soft glow behind */}
        <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/8 via-gold/6 to-transparent blur-2xl" />

        {/* Gold corner brackets */}
        <div className="pointer-events-none absolute -left-1.5 -top-1.5 h-8 w-8 border-l-2 border-t-2 border-gold/50 rounded-tl-lg" />
        <div className="pointer-events-none absolute -right-1.5 -top-1.5 h-8 w-8 border-r-2 border-t-2 border-gold/50 rounded-tr-lg" />
        <div className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-8 w-8 border-b-2 border-l-2 border-gold/50 rounded-bl-lg" />
        <div className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-8 w-8 border-b-2 border-r-2 border-gold/50 rounded-br-lg" />

        <div className="group relative overflow-hidden rounded-2xl border border-gold/20 shadow-[0_20px_50px_-20px_var(--primary)]">
          <div className="aspect-[3/4]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt={item.alt}
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              crossOrigin="anonymous"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-2 rounded-xl border border-gold/10" />
        </div>
      </div>

      {/* Caption text */}
      <div
        className="relative w-full text-center lg:w-[45%] lg:text-left"
        style={{
          animation: visible
            ? `fade-rise 1s cubic-bezier(0.22,1,0.36,1) 0.6s both`
            : "none",
          opacity: visible ? undefined : 0,
        }}
      >
        <div className={`mb-4 flex items-center gap-3 ${item.reverse ? "lg:justify-end" : "lg:justify-start"} justify-center`} aria-hidden="true">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/50" />
          <span className="text-gold text-sm">✦</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/50" />
        </div>

        <p className="font-sans text-xs uppercase tracking-[0.4em] text-primary/60 sm:text-sm">
          memory {index + 1}
        </p>
        <h3 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-5xl">
          {item.caption}
        </h3>
        <p className="mt-4 font-serif text-xl italic leading-relaxed text-muted-foreground text-pretty sm:text-2xl">
          {item.subtitle}
        </p>
        <p className="mt-4 font-sans text-sm leading-relaxed text-muted-foreground/80 text-pretty sm:text-base">
          {item.description}
        </p>
        <div className={`mt-6 flex items-center gap-3 ${item.reverse ? "lg:justify-end" : "lg:justify-start"} justify-center`} aria-hidden="true">
          <span className="h-px w-12 bg-gradient-to-r from-transparent via-gold/60 to-gold/60" />
          <span className="text-primary text-xs">❤</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent via-gold/60 to-gold/60" />
        </div>
      </div>
    </div>
  )
}

export function CinematicShowcase() {
  return (
    <section className="relative overflow-hidden px-4 py-28">
      <Sparkles count={24} />

      {/* Background glows */}
      <div className="pointer-events-none absolute left-1/4 top-1/3 h-80 w-80 rounded-full bg-primary/4 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-gold/5 blur-3xl" />

      <header className="mx-auto mb-20 max-w-2xl text-center">
        <div className="mb-4 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-gold text-sm">✦ ✦ ✦</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
        </div>
        <p className="font-sans text-sm uppercase tracking-[0.35em] text-primary/70">
          cherished memories
        </p>
        <h2 className="mt-3 font-serif text-5xl font-bold text-foreground sm:text-6xl">
          A Journey of Love
        </h2>
        <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed text-muted-foreground">
          Each moment captured in time, revealing the beautiful story of our little princess
        </p>
        <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </header>

      <div className="mx-auto flex max-w-5xl flex-col gap-24 sm:gap-28">
        {showcaseItems.map((item, i) => (
          <ShowcaseSlide key={item.src} item={item} index={i} />
        ))}
      </div>
    </section>
  )
}
