"use client"

import { useEffect, useState } from "react"

type SparklesProps = {
  count?: number
  className?: string
}

type Sparkle = {
  id: number
  top: number
  left: number
  size: number
  delay: number
  duration: number
}

// Soft twinkling sparkles used across the celebration.
// Generated only on the client to avoid SSR hydration mismatches.
export function Sparkles({ count = 18, className = "" }: SparklesProps) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([])

  useEffect(() => {
    setSparkles(
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: 3 + Math.random() * 6,
        delay: Math.random() * 4,
        duration: 2.5 + Math.random() * 3,
      })),
    )
  }, [count])

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-gold"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            boxShadow: "0 0 8px var(--gold), 0 0 14px var(--gold)",
            animation: `sparkle-twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
