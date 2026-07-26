"use client"

import { useEffect, useState } from "react"
import { Sparkles } from "@/components/sparkles"

/**
 * A live countdown timer to Tanvitha's birthday (27 July 2026, 6 PM IST),
 * displayed inside a pulsing heart shape with a scratch-reveal entrance animation.
 */
export function CountdownHeart() {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 })
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    // Birthday: 27 July 2026, 6:00 PM IST (UTC+5:30)
    const target = new Date("2026-07-27T18:00:00+05:30").getTime()

    function update() {
      const now = Date.now()
      const diff = Math.max(0, target - now)
      setTimeLeft({
        hours: Math.floor(diff / (1000 * 60 * 60)),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      })
    }

    update()
    const interval = setInterval(update, 1000)

    // Trigger the scratch-reveal after a short delay
    const timer = setTimeout(() => setRevealed(true), 300)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
    }
  }, [])

  const pad = (n: number) => String(n).padStart(2, "0")
  const isOver = timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0

  return (
    <section className="relative overflow-hidden px-4 py-24 sm:py-28 text-center">
      <Sparkles count={20} />

      {/* Background glows */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/6 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 top-1/3 h-64 w-64 rounded-full bg-rose/6 blur-3xl" />

      {/* Section header */}
      <header className="mx-auto mb-12 max-w-2xl">
        <div className="mb-4 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-gold text-sm">🎂 ✦ 🎂</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
        </div>
        <p className="font-sans text-sm uppercase tracking-[0.35em] text-primary/70">
          the celebration begins in
        </p>
        <h2 className="mt-3 font-serif text-4xl font-bold text-foreground sm:text-5xl">
          Countdown to Magic ✨
        </h2>
        <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </header>

      {/* Heart-shaped countdown container with scratch-reveal */}
      <div
        className="relative mx-auto"
        style={{
          width: "min(340px, 85vw)",
          height: "min(320px, 80vw)",
          animation: revealed ? "heart-scratch-reveal 1.8s cubic-bezier(0.22,1,0.36,1) both" : "none",
          opacity: revealed ? undefined : 0,
        }}
      >
        {/* The heart shape using CSS clip-path */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            clipPath: "path('M170 30 C170 30 130 0 85 0 C38 0 0 35 0 80 C0 145 70 195 170 290 C270 195 340 145 340 80 C340 35 302 0 255 0 C210 0 170 30 170 30 Z')",
          }}
        >
          {/* Gradient background inside heart */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-rose-500 to-primary" />

          {/* Shimmer overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent"
            style={{
              animation: "shimmer-text 4s linear infinite",
              backgroundSize: "200% 100%",
            }}
          />

          {/* Inner dashed heart border */}
          <div
            className="absolute inset-3"
            style={{
              clipPath: "path('M155 28 C155 28 120 2 80 2 C40 2 6 32 6 72 C6 130 65 175 155 260 C245 175 304 130 304 72 C304 32 270 2 230 2 C190 2 155 28 155 28 Z')",
              border: "2px dashed rgba(255,255,255,0.3)",
            }}
          />

          {/* Countdown content inside heart */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pt-4">
            {isOver ? (
              <>
                <span className="text-4xl mb-2">🎉</span>
                <p className="font-serif text-2xl font-bold text-white drop-shadow-lg">
                  It&apos;s Party Time!
                </p>
              </>
            ) : (
              <>
                {/* Timer digits */}
                <div className="flex items-baseline gap-1 sm:gap-2">
                  {/* Hours */}
                  <div className="flex flex-col items-center">
                    <span
                      className="font-serif text-4xl font-bold text-white drop-shadow-lg sm:text-5xl tabular-nums"
                      style={{ textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}
                    >
                      {pad(timeLeft.hours)}
                    </span>
                    <span className="mt-1 font-sans text-[0.6rem] uppercase tracking-widest text-white/70">
                      Hours
                    </span>
                  </div>

                  <span className="text-2xl font-bold text-white/80 pb-4 sm:text-3xl animate-pulse-colon">:</span>

                  {/* Minutes */}
                  <div className="flex flex-col items-center">
                    <span
                      className="font-serif text-4xl font-bold text-white drop-shadow-lg sm:text-5xl tabular-nums"
                      style={{ textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}
                    >
                      {pad(timeLeft.minutes)}
                    </span>
                    <span className="mt-1 font-sans text-[0.6rem] uppercase tracking-widest text-white/70">
                      Minutes
                    </span>
                  </div>

                  <span className="text-2xl font-bold text-white/80 pb-4 sm:text-3xl animate-pulse-colon">:</span>

                  {/* Seconds */}
                  <div className="flex flex-col items-center">
                    <span
                      className="font-serif text-4xl font-bold text-white drop-shadow-lg sm:text-5xl tabular-nums"
                      style={{ textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}
                    >
                      {pad(timeLeft.seconds)}
                    </span>
                    <span className="mt-1 font-sans text-[0.6rem] uppercase tracking-widest text-white/70">
                      Seconds
                    </span>
                  </div>
                </div>

                {/* Label inside heart */}
                <p className="mt-3 font-sans text-xs uppercase tracking-[0.3em] text-white/80">
                  Until the Party 🎂
                </p>
              </>
            )}
          </div>
        </div>

        {/* Pulsing glow behind the heart */}
        <div
          className="absolute -inset-6 -z-10 rounded-full bg-primary/20 blur-3xl"
          style={{ animation: "gentle-pulse 3s ease-in-out infinite" }}
        />

        {/* Floating decorations around heart */}
        <span
          className="absolute -left-6 top-1/4 text-xl"
          style={{ animation: "soft-float 4s ease-in-out 0.3s infinite" }}
          aria-hidden="true"
        >✨</span>
        <span
          className="absolute -right-6 top-1/3 text-xl"
          style={{ animation: "soft-float 5s ease-in-out 1s infinite" }}
          aria-hidden="true"
        >🌟</span>
        <span
          className="absolute left-1/4 -bottom-4 text-lg"
          style={{ animation: "soft-float 4.5s ease-in-out 0.6s infinite" }}
          aria-hidden="true"
        >💕</span>
      </div>

      {/* Date info below */}
      <div className="mt-10">
        <p className="font-serif text-xl italic text-muted-foreground">
          27th July 2026 · 6:00 PM
        </p>
        <p className="mt-2 font-sans text-sm text-primary/70">
          📍 Ajjada, Near Naidu Street
        </p>
      </div>
    </section>
  )
}
