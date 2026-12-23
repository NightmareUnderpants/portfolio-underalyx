import type { GamesCardData } from '@/lib/games'
import {
  sectionBorder,
  sectionCardBase,
  sectionCopy,
  sectionDescription,
  sectionEyebrow,
  sectionHeading,
} from './cardStyles'
import { GamesGallery } from './GamesGallery'

type GamesCardProps = {
  games: GamesCardData
}

export function GamesCard({ games }: GamesCardProps) {
  return (
    <article
      className={`${sectionCardBase} overflow-visible md:grid-cols-[minmax(260px,0.42fr)_minmax(0,0.58fr)]`}
    >
      <div className={sectionBorder} aria-hidden="true" />

      <div className={sectionCopy}>
        <p className={sectionEyebrow}>{games.eyebrow}</p>
        <h2 className={sectionHeading}>{games.title}</h2>
        <p className={sectionDescription}>{games.description}</p>
      </div>

      <div
        className="relative h-full min-w-0"
        style={{
          width: 'calc(100% + max(1.5rem, (100vw - 80rem) / 2))',
        }}
      >
        <GamesGallery items={games.items} />
      </div>
    </article>
  )
}
