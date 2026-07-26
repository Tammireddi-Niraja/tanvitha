"use client"

import { useState } from "react"
import { InvitationSeal } from "@/components/invitation-seal"
import { InvitationCard } from "@/components/invitation-card"
import { CountdownHeart } from "@/components/countdown-heart"
import { FramedPhoto } from "@/components/framed-photo"
import { DadMessage } from "@/components/dad-message"
import { MomMessage } from "@/components/mom-message"
import { CinematicShowcase } from "@/components/cinematic-showcase"
import { BirthdayHero } from "@/components/birthday-hero"
import { GrowingUp } from "@/components/growing-up"
import { PhotoGallery } from "@/components/photo-gallery"
import { Surprise } from "@/components/surprise"
import { ThankYou, SiteFooter } from "@/components/thank-you"
import { MusicPlayer } from "@/components/music-player"
import { Sparkles } from "@/components/sparkles"

type Stage = "seal" | "card" | "journey"

/** Elegant section divider with gold ornament */
function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-6" aria-hidden="true">
      <span className="h-px w-20 bg-gradient-to-r from-transparent to-gold/30" />
      <span className="mx-4 flex items-center justify-center text-gold/40 text-lg">✦</span>
      <span className="h-px w-20 bg-gradient-to-l from-transparent to-gold/30" />
    </div>
  )
}

/** Welcome heading at the start of the journey */
function WelcomeHeading() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:py-28 text-center">
      <Sparkles count={24} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />

      <div className="animate-fade-rise relative mx-auto max-w-2xl">
        <div className="mb-6 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-3xl">🎂</span>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60" />
        </div>

        <p className="font-sans text-sm uppercase tracking-[0.4em] text-primary/70">
          Welcome to
        </p>
        <h1 className="mt-3 font-serif text-5xl font-bold text-foreground sm:text-7xl">
          Tanvitha&apos;s <span className="text-primary">Birthday</span>
        </h1>
        <h2 className="mt-2 font-serif text-3xl italic text-gold sm:text-4xl">
          Celebration 🎉
        </h2>

        <p className="mx-auto mt-6 max-w-md font-sans leading-relaxed text-muted-foreground">
          Join us on a magical journey through four wonderful years of love,
          laughter, and unforgettable memories with our little princess.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4 text-2xl" aria-hidden="true">
          <span className="transition-transform duration-300 hover:scale-125">🎈</span>
          <span className="transition-transform duration-300 hover:scale-125">🎁</span>
          <span className="transition-transform duration-300 hover:scale-125">👑</span>
          <span className="transition-transform duration-300 hover:scale-125">🎂</span>
          <span className="transition-transform duration-300 hover:scale-125">🎀</span>
        </div>

        {/* Birthday girl portrait */}
        <div className="relative mx-auto mt-12 flex items-center justify-center">
          {/* Outer glow ring */}
          <div className="absolute h-64 w-64 rounded-full bg-gradient-to-br from-primary/20 via-gold/15 to-primary/20 blur-2xl sm:h-80 sm:w-80" />
          
          {/* Decorative spinning ring */}
          <div
            className="absolute h-60 w-60 rounded-full border-2 border-dashed border-gold/30 sm:h-72 sm:w-72"
            style={{ animation: "spin 20s linear infinite" }}
          />
          
          {/* Photo container */}
          <div className="relative h-52 w-52 overflow-hidden rounded-full border-4 border-white shadow-[0_20px_60px_-15px_var(--primary)] sm:h-64 sm:w-64">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/age-4.jpg"
              alt="Tanvitha, the birthday girl, smiling beautifully"
              className="h-full w-full object-cover object-top"
              crossOrigin="anonymous"
            />
            {/* Inner gold ring accent */}
            <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-gold/30" />
          </div>
          
          {/* Small decorative dots */}
          <div className="absolute -right-2 top-4 h-3 w-3 rounded-full bg-gold/40 sm:-right-4" />
          <div className="absolute -left-2 bottom-6 h-2 w-2 rounded-full bg-primary/40 sm:-left-4" />
          <div className="absolute -bottom-1 right-8 h-2.5 w-2.5 rounded-full bg-gold/30" />
        </div>

        <div className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>
    </section>
  )
}

/**
 * IMAGE USAGE MAP (each used exactly ONCE):
 * ──────────────────────────────────────────
 *  1. image-1.jpg             → InvitationSeal
 *  2. thanvitha.jpg            → InvitationCard
 *  3. tanvitha-family.jpg      → FramedPhoto (family)
 *  4. tanvitha-red-beach.jpg   → FramedPhoto (birthday girl)
 *  5. dad-little-princess.jpg  → DadMessage
 *  6. mom-little-princess.jpg  → MomMessage
 *  7. image-2.jpg              → CinematicShowcase slide 1
 *  8. image-3.jpg              → CinematicShowcase slide 2
 *  9. image-4.jpg              → CinematicShowcase slide 3
 * 10. image-5.jpg              → CinematicShowcase slide 4
 * 11. image-6.jpg              → CinematicShowcase slide 5
 * 12. image-7.jpg              → CinematicShowcase slide 6
 * 13. age-4.jpg                → BirthdayHero
 * 14. age-1.jpeg               → GrowingUp (Age 1)
 * 15. age-2.jpg                → GrowingUp (Age 2)
 * 16. age-3.jpg                → GrowingUp (Age 3)
 * 17. image-8.jpg              → GrowingUp (Age 4)
 * 18. image-9.jpg              → PhotoGallery (photo 1)
 * 19. image-10.jpg             → PhotoGallery (photo 2)
 * 20. family-group.jpg         → ThankYou
 */

export default function Page() {
  const [stage, setStage] = useState<Stage>("seal")

  return (
    <main className="relative min-h-screen bg-background">
      {/* Floating music player */}
      {stage === "journey" && (
        <MusicPlayer src="/music/song.mp3" autoPlay />
      )}

      {stage === "seal" && <InvitationSeal onOpen={() => setStage("card")} />}

      {stage === "card" && <InvitationCard onOpenJourney={() => setStage("journey")} />}

      {stage === "journey" && (
        <div className="animate-fade-rise">

          {/* Welcome heading — grand opening of the journey */}
          <WelcomeHeading />

          <SectionDivider />

          {/* Countdown — heart-shaped timer to the party */}
          <CountdownHeart />

          <SectionDivider />

          {/* #3 — Family photo with Slow Parallax */}
          <FramedPhoto
            src="/images/tanvitha-family.jpg"
            alt="Tanvitha with her mother and father at her birthday celebration"
            eyebrow="the family behind the celebration"
            title="Our Little Family"
            subtitle="Held close by the two hearts that love her most"
            objectPosition="top"
            animationName="parallax-drift"
          />

          <SectionDivider />

          {/* #4 — Birthday girl with Golden Light Sweep */}
          <FramedPhoto
            reverse
            src="/images/tanvitha-red-beach.jpg"
            alt="Tanvitha as a baby in a red dress on the beach"
            eyebrow="our birthday girl"
            title="Sweet Tanvitha"
            subtitle="Our tiny star, glowing bright from the very beginning"
            objectPosition="top"
            animationName="golden-light-sweep"
          />

          <SectionDivider />

          {/* #5 — Dad's heartfelt birthday message */}
          <DadMessage />

          <SectionDivider />

          {/* #6 — Mom's heartfelt birthday message */}
          <MomMessage />

          <SectionDivider />

          {/* #7–12 — Cinematic Showcase (6 unique photos, 6 unique animations) */}
          <CinematicShowcase />

          <SectionDivider />

          {/* #13 — Birthday Hero with Focus Pull */}
          <BirthdayHero />

          <SectionDivider />

          {/* #14–17 — Growing Up (4 unique photos, 4 unique animations) */}
          <GrowingUp />

          <SectionDivider />

          {/* #18–19 — Photo Gallery (2 unique photos, 2 unique animations) */}
          <PhotoGallery />

          <SectionDivider />

          {/* Surprise (no photo) */}
          <Surprise />

          <SectionDivider />

          {/* #20 — Thank You with Warm Glow */}
          <ThankYou />
          <SiteFooter />
        </div>
      )}
    </main>
  )
}
