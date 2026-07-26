"use client"

import { useEffect, useRef, useState, useCallback } from "react"

interface MusicPlayerProps {
  /** Path to the audio file in /public, e.g. "/music/birthday-song.mp3" */
  src: string
  /** Whether to attempt autoplay (will start after user interaction) */
  autoPlay?: boolean
}

export function MusicPlayer({ src, autoPlay = true }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)

  // Create audio element once
  useEffect(() => {
    const audio = new Audio(src)
    audio.loop = true
    audio.volume = 0.5
    audio.preload = "auto"
    audioRef.current = audio

    audio.addEventListener("play", () => setIsPlaying(true))
    audio.addEventListener("pause", () => setIsPlaying(false))

    return () => {
      audio.pause()
      audio.src = ""
      audio.removeEventListener("play", () => setIsPlaying(true))
      audio.removeEventListener("pause", () => setIsPlaying(false))
    }
  }, [src])

  // Auto-play when component mounts (user already clicked "open" so interaction is valid)
  useEffect(() => {
    if (autoPlay && audioRef.current && !hasInteracted) {
      const playPromise = audioRef.current.play()
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setHasInteracted(true)
          })
          .catch(() => {
            // Autoplay blocked — we'll play on first user click
            setHasInteracted(false)
          })
      }
    }
  }, [autoPlay, hasInteracted])

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return
    if (audioRef.current.paused) {
      audioRef.current.play().catch(() => {})
      setHasInteracted(true)
    } else {
      audioRef.current.pause()
    }
  }, [])

  return (
    <button
      type="button"
      onClick={togglePlay}
      aria-label={isPlaying ? "Pause background music" : "Play background music"}
      className="music-player-btn group"
      title={isPlaying ? "Pause music" : "Play music"}
    >
      {/* Pulsing ring behind the button when music is playing */}
      {isPlaying && (
        <>
          <span className="music-pulse-ring music-pulse-ring--1" />
          <span className="music-pulse-ring music-pulse-ring--2" />
        </>
      )}

      {/* Spinning disc */}
      <span className={`music-disc ${isPlaying ? "music-disc--spinning" : ""}`}>
        <span className="music-disc__inner" />
      </span>

      {/* Icon overlay */}
      <span className="music-icon">
        {isPlaying ? (
          /* Animated equalizer bars */
          <span className="music-eq">
            <span className="music-eq__bar music-eq__bar--1" />
            <span className="music-eq__bar music-eq__bar--2" />
            <span className="music-eq__bar music-eq__bar--3" />
            <span className="music-eq__bar music-eq__bar--4" />
          </span>
        ) : (
          /* Play icon */
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="music-play-icon"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </span>

      {/* Label tooltip */}
      <span className="music-tooltip">
        {isPlaying ? "Tap to pause" : "Tap to play"}
      </span>
    </button>
  )
}
