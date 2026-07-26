"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles } from "@/components/sparkles"

/**
 * A heartfelt mother-daughter section with a beautifully framed photo
 * and an animated birthday message from Mom.
 * Animation #6 — Dreamy Bokeh Transition (slide-from-right)
 */
export function MomMessage() {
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
      className="relative overflow-hidden px-4 py-28 sm:py-32"
    >
      {/* Background atmospheric effects */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-full">
        <div className="absolute right-1/4 top-1/4 h-80 w-80 rounded-full bg-rose/6 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 h-64 w-64 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <Sparkles count={28} />

      <div className="relative mx-auto max-w-5xl">
        {/* Section header */}
        <header
          className="mx-auto mb-16 max-w-2xl text-center"
          style={{
            animation: visible ? "fade-rise 0.9s cubic-bezier(0.22,1,0.36,1) both" : "none",
            opacity: visible ? undefined : 0,
          }}
        >
          <div className="mb-4 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
            <span className="text-gold text-sm">🌼 ✦ 🌼</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
          </div>
          <p className="font-sans text-sm uppercase tracking-[0.35em] text-primary/70">
            a mother&apos;s love
          </p>
          <h2 className="mt-3 font-serif text-5xl font-bold text-foreground sm:text-6xl">
            My Little Miracle
          </h2>
          <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </header>

        {/* Content: reversed layout — text on left, photo on right */}
        <div className="flex flex-col-reverse items-center gap-12 lg:flex-row lg:items-start lg:gap-16">

          {/* Message card — slides from left (mom-message-in) */}
          <div
            className="relative w-full lg:w-1/2 lg:pt-6"
            style={{
              animation: visible ? "mom-message-in 1.2s cubic-bezier(0.22,1,0.36,1) 0.7s both" : "none",
              opacity: visible ? undefined : 0,
            }}
          >
            <div className="relative rounded-3xl border border-gold/25 bg-card/90 p-8 shadow-[0_20px_50px_-20px_var(--primary)] backdrop-blur sm:p-10">
              <div className="pointer-events-none absolute inset-3 rounded-2xl border border-dashed border-gold/20" />

              <div className="mb-6 flex items-center justify-center gap-3" aria-hidden="true">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/50" />
                <span className="text-3xl">🌼</span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/50" />
              </div>

              <h3 className="text-center font-serif text-2xl font-bold text-primary sm:text-3xl">
                Happy Birthday, My Little Miracle!
              </h3>

              <div className="mx-auto my-5 flex items-center justify-center gap-2" aria-hidden="true">
                <span>🎉</span>
                <span className="h-px w-16 bg-gradient-to-r from-gold/60 via-gold to-gold/60" />
                <span>💕</span>
              </div>

              <p
                className="text-center font-sans text-base leading-[1.9] text-muted-foreground sm:text-lg"
                style={{
                  animation: visible ? "fade-rise 1s cubic-bezier(0.22,1,0.36,1) 1.2s both" : "none",
                  opacity: visible ? undefined : 0,
                }}
              >
                Being your mother is the greatest blessing of my life. Your tiny hands have held
                my heart since the day you were born. No matter how much you grow, you will always
                be my precious baby. Wishing you a lifetime of love, happiness, and beautiful dreams.
                I love you endlessly.
              </p>

              <div
                className="mt-8 flex items-center justify-center gap-3 text-2xl"
                style={{
                  animation: visible ? "fade-rise 0.8s cubic-bezier(0.22,1,0.36,1) 1.6s both" : "none",
                  opacity: visible ? undefined : 0,
                }}
                aria-hidden="true"
              >
                <span className="transition-transform duration-300 hover:scale-125">❤️</span>
                <span className="transition-transform duration-300 hover:scale-125">🎂</span>
                <span className="transition-transform duration-300 hover:scale-125">✨</span>
                <span className="transition-transform duration-300 hover:scale-125">🌸</span>
                <span className="transition-transform duration-300 hover:scale-125">💕</span>
              </div>

              <p
                className="mt-6 text-center font-serif text-xl italic text-primary"
                style={{
                  animation: visible ? "fade-rise 0.8s cubic-bezier(0.22,1,0.36,1) 1.9s both" : "none",
                  opacity: visible ? undefined : 0,
                }}
              >
                — With Endless Love, Mommy ❤️
              </p>
            </div>
          </div>

          {/* Photo frame — Dreamy Bokeh Transition (slides from right) */}
          <div
            className="relative w-full max-w-md shrink-0 lg:w-1/2"
            style={{
              animation: visible ? "mom-photo-in 1.4s cubic-bezier(0.22,1,0.36,1) 0.3s both" : "none",
              opacity: visible ? undefined : 0,
            }}
          >
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-bl from-rose/15 via-primary/10 to-gold/10 blur-2xl" />

            <div className="pointer-events-none absolute -left-2 -top-2 h-10 w-10 border-l-2 border-t-2 border-gold/60 rounded-tl-lg" />
            <div className="pointer-events-none absolute -right-2 -top-2 h-10 w-10 border-r-2 border-t-2 border-gold/60 rounded-tr-lg" />
            <div className="pointer-events-none absolute -bottom-2 -left-2 h-10 w-10 border-b-2 border-l-2 border-gold/60 rounded-bl-lg" />
            <div className="pointer-events-none absolute -bottom-2 -right-2 h-10 w-10 border-b-2 border-r-2 border-gold/60 rounded-br-lg" />

            <div className="relative overflow-hidden rounded-2xl border-2 border-gold/30 shadow-[0_30px_60px_-20px_var(--primary)]">
              <div className="mom-photo-ken-burns aspect-[3/4] sm:aspect-[4/5]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/mom-little-princess.jpg"
                  alt="A loving mother holding her little princess Tanvitha"
                  className="h-full w-full object-cover object-top"
                  crossOrigin="anonymous"
                />
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-2 rounded-xl border border-gold/20" />

              <span
                className="absolute -left-3 top-8 text-2xl"
                style={{ animation: "soft-float 4s ease-in-out 0.4s infinite" }}
                aria-hidden="true"
              >🌸</span>
              <span
                className="absolute -right-3 bottom-16 text-xl"
                style={{ animation: "soft-float 5s ease-in-out 1.2s infinite" }}
                aria-hidden="true"
              >💕</span>
            </div>

            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-rose-500 to-primary px-6 py-2 font-sans text-xs font-bold uppercase tracking-widest text-white shadow-lg">
              Mom &amp; Princess 🌼
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
