import Image from 'next/image'
import Link from 'next/link'
import { gamesCard } from '@/lib/games'

const demoVideoSrc =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'

export default function GamesPage() {
  const [featuredGame, secondGame] = gamesCard.items

  return (
    <main className="overflow-hidden bg-[#050507] text-white">
      <section className="relative flex min-h-screen items-end overflow-hidden px-6 pb-14 pt-32 sm:px-10 sm:pb-20 lg:px-16">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          poster={featuredGame.imageSrc}
          aria-hidden="true"
        >
          <source src={demoVideoSrc} type="video/mp4" />
        </video>
        <Image
          src={featuredGame.imageSrc}
          alt=""
          fill
          priority
          className="-z-10 object-cover"
          sizes="100vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/35" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.58)_44%,rgba(0,0,0,0.12)_76%),linear-gradient(0deg,rgba(5,5,7,0.9)_0%,transparent_50%)]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.32em] text-white/55">
            Under Alyx · interactive worlds
          </p>
          <h1 className="display-heading max-w-3xl text-6xl uppercase sm:text-8xl lg:text-[9.5rem]">
            Enter the<br />
            unknown
          </h1>
          <p className="text-pretty mt-7 max-w-lg text-base leading-7 text-white/75 sm:text-lg">
            Games about perception, memory and the places we visit when the
            world stops feeling safe.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center rounded-full bg-white px-6 text-sm font-semibold text-black transition-[background-color,scale] duration-200 ease-out hover:bg-white/85 active:scale-[0.96]"
            >
              Explore worlds
            </a>
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white/55">
              Scroll to explore
            </span>
          </div>
        </div>

        <p className="absolute right-6 bottom-7 z-10 text-xs font-semibold tracking-[0.22em] text-white/55 sm:right-10 lg:right-16">
          01 — 02
        </p>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mb-12 flex items-end justify-between gap-6 sm:mb-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/40">
              Selected works
            </p>
            <h2 className="display-heading mt-4 text-5xl sm:text-6xl">Worlds</h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm leading-6 text-white/50 sm:block">
            Two stories made to be explored slowly.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {[featuredGame, secondGame].map((game, index) => (
            <article key={game.title} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                <Image
                  src={game.imageSrc}
                  alt={game.imageAlt}
                  fill
                  className="media-outline object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute top-5 left-5 text-xs font-semibold tracking-[0.22em] text-white/65">
                  0{index + 1}
                </span>
                <div className="absolute right-6 bottom-6 left-6">
                  <h3 className="display-heading text-4xl uppercase sm:text-5xl">
                    {game.title}
                  </h3>
                  <p className="text-pretty mt-3 max-w-md leading-6 text-white/70">
                    {game.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 border-t border-white/10 pt-8 sm:mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/40">
            Experiments & prototypes
          </p>
          <p className="text-pretty mt-4 max-w-xl text-lg leading-8 text-white/65">
            Small worlds, visual tests and unfinished ideas will appear here as
            they take shape.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex min-h-11 items-center text-sm font-semibold text-white/80 underline decoration-white/30 underline-offset-8 transition-[color,text-decoration-color] duration-200 hover:text-white hover:decoration-white"
          >
            Back to main page
          </Link>
        </div>
      </section>
    </main>
  )
}
