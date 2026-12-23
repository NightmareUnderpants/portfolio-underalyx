import { BioCard } from '@/app/main/components/BioCard'
import { GamesCard } from '@/app/main/components/GamesCard'
import { MusicCard } from '@/app/main/components/MusicCard'
import { gamesCard } from '@/lib/games'
import { musicCard } from '@/lib/music'
import { profileCard } from '@/lib/profile'

export default function MainPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-black px-6 py-16 text-white">
      <section className="mx-auto max-w-7xl">
        <BioCard profile={profileCard} />
        <GamesCard games={gamesCard} />
        <MusicCard music={musicCard} />
      </section>
    </main>
  )
}
