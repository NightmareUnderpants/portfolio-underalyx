'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { GameGalleryItem } from '@/lib/games'

type GamesGalleryProps = {
  items: GameGalleryItem[]
}

const SLIDE_INTERVAL_MS = 4200

export function GamesGallery({ items }: GamesGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeItem = items[activeIndex]

  useEffect(() => {
    if (items.length < 2) {
      return
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % items.length)
    }, SLIDE_INTERVAL_MS)

    return () => window.clearInterval(intervalId)
  }, [items.length])

  return (
    <div className="relative h-full min-h-[340px] self-stretch overflow-hidden bg-white/[0.03] md:min-h-full">
      {items.map((item, index) => (
        <Image
          key={item.imageSrc}
          src={item.imageSrc}
          alt={item.imageAlt}
          fill
          className={`media-outline object-cover transition-[opacity,transform] duration-1000 ease-out ${
            index === activeIndex
              ? 'translate-x-0 opacity-100'
              : 'translate-x-8 opacity-0'
          }`}
          sizes="(min-width: 768px) 60vw, 100vw"
          priority={index === 0}
        />
      ))}

      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black via-black/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/72 to-transparent"
        aria-hidden="true"
      />

      <div className="absolute right-6 bottom-6 left-6 z-10 sm:right-8 sm:bottom-8 sm:left-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/45">
          {activeItem.title}
        </p>
        <p className="mt-3 max-w-xl text-base leading-7 text-white/72">
          {activeItem.description}
        </p>

        <div className="mt-5 flex gap-2" aria-label="Gallery progress">
          {items.map((item, index) => (
            <span
              key={item.title}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out ${
                index === activeIndex ? 'w-8 bg-white' : 'w-3 bg-white/25'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
