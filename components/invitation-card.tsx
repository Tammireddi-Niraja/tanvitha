"use client"

import { Sparkles } from "@/components/sparkles"

const details = [
  { icon: "📅", label: "Date", value: "27 July 2026" },
  { icon: "🕕", label: "Time", value: "6:00 PM onwards" },
  { icon: "📍", label: "Venue", value: "Ajjada, Near Naidu Street" },
]

export function InvitationCard({ onOpenJourney }: { onOpenJourney: () => void }) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16">
      <Sparkles count={20} />

      <div className="animate-fade-rise relative w-full max-w-xl rounded-3xl border border-gold/40 bg-card/90 p-8 text-center shadow-[0_25px_60px_-25px_var(--primary)] backdrop-blur sm:p-12">
        <div className="pointer-events-none absolute inset-3 rounded-2xl border border-dashed border-gold/40" />

        {/* framed portrait */}
        <div className="relative mx-auto mb-6 h-28 w-28">
          <span className="absolute -inset-1.5 rounded-full border border-dashed border-gold/60" />
          <span className="absolute -inset-1 rounded-full bg-primary/15 blur-md" />
          <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-card shadow-[0_12px_30px_-12px_var(--primary)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/thanvitha.jpg"
              alt="Tanvitha, the birthday girl, smiling beautifully"
              className="h-full w-full object-cover"
              style={{ objectPosition: "center 30%" }}
              crossOrigin="anonymous"
            />
          </div>
        </div>

        <p className="font-sans text-sm tracking-[0.25em] text-primary/70">✨ You&apos;re Invited ✨</p>

        <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-foreground text-balance sm:text-5xl">
          Tanvitha&apos;s 4th Birthday
        </h1>
        <p className="mt-1 font-serif text-2xl italic text-gold sm:text-3xl">Celebration</p>

        <p className="mx-auto mt-6 max-w-md font-sans leading-relaxed text-muted-foreground">
          With hearts full of love and joy, we warmly invite you to celebrate our little princess
        </p>
        <p className="mt-4 font-serif text-3xl font-semibold text-primary">✨ Tanvitha ✨</p>
        <p className="mt-1 font-sans text-sm uppercase tracking-widest text-muted-foreground">turning</p>
        <p className="font-serif text-2xl font-bold text-gold">4 Wonderful Years</p>

        <div className="mx-auto my-8 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />

        <div className="grid gap-4 sm:grid-cols-3">
          {details.map((d) => (
            <div
              key={d.label}
              className="rounded-2xl border border-border bg-blush/50 px-3 py-4"
            >
              <div className="text-2xl" aria-hidden="true">
                {d.icon}
              </div>
              <p className="mt-1 font-sans text-xs uppercase tracking-widest text-primary/70">{d.label}</p>
              <p className="mt-0.5 font-serif text-sm font-semibold text-foreground text-pretty">{d.value}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenJourney}
          className="group mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-sans text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-[0_12px_30px_-10px_var(--primary)] transition-all duration-300 hover:scale-105 hover:shadow-[0_16px_40px_-10px_var(--primary)]"
        >
          <span aria-hidden="true">✨</span>
          Open Tanvitha&apos;s Journey
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
        <p className="mt-4 font-sans text-xs text-muted-foreground">
          The rest of the celebration unlocks once you open the journey
        </p>
      </div>
    </section>
  )
}
