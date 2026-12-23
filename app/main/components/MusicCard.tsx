'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { MusicCardData } from '@/lib/music'
import {
  sectionBorder,
  sectionCardBase,
  sectionCopy,
  sectionDescription,
  sectionEyebrow,
  sectionHeading,
} from './cardStyles'

type MusicCardProps = {
  music: MusicCardData
}

const bars = [42, 76, 52, 94, 62, 38, 84, 58, 70, 46, 88, 56, 34, 78, 50, 66]

export function MusicCard({ music }: MusicCardProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.72)
  const activeTrack = music.tracks[activeIndex]
  const progress = duration > 0 ? currentTime / duration : 0

  useEffect(() => {
    const audio = audioRef.current

    if (!audio) {
      return
    }

    audio.pause()
    audio.load()
    setCurrentTime(0)
    setDuration(0)

    if (!isPlaying) {
      return
    }

    void audio.play().catch(() => {
      setIsPlaying(false)
    })
  }, [activeIndex, isPlaying])

  useEffect(() => {
    const audio = audioRef.current

    if (!audio) {
      return
    }

    audio.volume = volume
  }, [volume])

  const togglePlayback = () => {
    const audio = audioRef.current

    if (!audio) {
      return
    }

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    void audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false))
  }

  const selectTrack = (index: number) => {
    if (index === activeIndex) {
      return
    }

    setActiveIndex(index)
  }

  const seekTrack = (value: number) => {
    const audio = audioRef.current

    if (!audio || !duration) {
      return
    }

    const safeValue = Math.min(1, Math.max(0, value))
    const nextTime = duration * safeValue
    audio.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  return (
    <article
      className={`${sectionCardBase} overflow-hidden md:grid-cols-[minmax(220px,0.3fr)_minmax(0,0.7fr)]`}
    >
      <div className={sectionBorder} aria-hidden="true" />

      <div
        className={`pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[46vw] transition-opacity duration-700 ease-out md:block ${
          activeTrack.coverSrc && isPlaying ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      >
        {activeTrack.coverSrc ? (
          <>
            <Image
              src={activeTrack.coverSrc}
              alt=""
              fill
              className="scale-110 object-cover opacity-45 blur-3xl brightness-125"
              sizes="46vw"
            />
            <Image
              src={activeTrack.coverSrc}
              alt=""
              fill
              className="media-outline object-cover opacity-62"
              sizes="46vw"
            />
            <div className="absolute inset-0 bg-black/45" />
            <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-black via-black/80 to-transparent" />
            <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-black/70 to-transparent" />
          </>
        ) : null}
      </div>

      <div className="relative flex min-h-80 items-center justify-center overflow-hidden bg-white/[0.03] p-6 sm:p-8 md:p-12">

        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out ${
            isPlaying ? 'opacity-100' : 'opacity-45'
          }`}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.18),transparent_42%)]" />
          <div className="absolute inset-x-0 top-1/2 flex h-56 -translate-y-1/2 items-center justify-center gap-2 px-8">
            {bars.map((height, index) => (
              <span
                key={`${height}-${index}`}
                className={`w-full max-w-3 rounded-full bg-white/35 ${
                  isPlaying ? 'animate-pulse' : ''
                }`}
                style={{
                  height: `${height}%`,
                  animationDelay: `${index * 90}ms`,
                  animationDuration: `${900 + (index % 5) * 120}ms`,
                }}
              />
            ))}
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/15 to-black/30"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 bg-gradient-to-r from-transparent via-black/70 to-black"
          aria-hidden="true"
        />

        <audio
          ref={audioRef}
          preload="metadata"
          onEnded={() => setIsPlaying(false)}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
          onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        >
          <source src={activeTrack.audioSrc} type="audio/mpeg" />
        </audio>

        <div className="relative z-20 flex w-full max-w-48 flex-col items-center">
          <button
            type="button"
            onClick={togglePlayback}
            className="inline-flex size-28 items-center justify-center rounded-full bg-black text-sm font-semibold uppercase tracking-[0.22em] text-white shadow-[0_0_120px_rgba(255,255,255,0.18)] ring-1 ring-white/15 transition-[scale,background-color,box-shadow,--tw-ring-color] duration-150 ease-out hover:bg-zinc-900 hover:shadow-[0_0_46px_rgba(255,255,255,0.34),0_0_100px_rgba(255,255,255,0.18)] hover:ring-white/35 active:scale-[0.96] sm:size-32"
            aria-pressed={isPlaying}
          >
            {isPlaying ? music.stopLabel : music.playLabel}
          </button>

          <button
            type="button"
            className="mt-3 flex min-h-10 w-full items-center justify-center"
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect()
              seekTrack((event.clientX - rect.left) / rect.width)
            }}
            aria-label="Seek track"
          >
            <span
              className={`block h-2 overflow-hidden rounded-full bg-white/18 transition-[width] duration-500 ease-out ${
                isPlaying || progress > 0 ? 'w-full' : 'w-2'
              }`}
            >
              <span
                className="block h-full rounded-full bg-white transition-[width] duration-200 ease-out"
                style={{
                  width: `${Math.max(isPlaying ? 4 : 0, progress * 100)}%`,
                }}
              />
            </span>
          </button>

          <label className="mt-2 flex w-full items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-white/35">
            Vol
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(event) => setVolume(Number(event.currentTarget.value))}
              className="h-px flex-1 cursor-pointer appearance-none bg-white/25 accent-white"
              aria-label="Volume"
            />
          </label>
        </div>
      </div>

      <div className={`${sectionCopy} relative z-10`}>
        <p className={sectionEyebrow}>{music.eyebrow}</p>
        <h2 className={sectionHeading}>{music.title}</h2>
        <p className={sectionDescription}>{music.description}</p>

        <div className="mt-8 flex max-w-xl flex-wrap gap-x-5 gap-y-2" aria-label="Track list">
          {music.tracks.map((track, index) => {
            const isActive = index === activeIndex

            return (
              <button
                key={track.audioSrc}
                type="button"
                onClick={() => selectTrack(index)}
                className={`min-h-10 border-b py-1 text-left text-sm transition-[border-color,color,scale] duration-150 ease-out active:scale-[0.96] ${
                  isActive
                    ? 'border-white/35 text-white'
                    : 'border-white/0 text-white/38 hover:border-white/18 hover:text-white/70'
                }`}
                aria-pressed={isActive}
              >
                <span>{track.title}</span>
              </button>
            )
          })}
        </div>
      </div>
    </article>
  )
}
