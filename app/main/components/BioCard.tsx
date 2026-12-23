import Image from 'next/image'
import Link from 'next/link'
import type { ProfileCardData } from '@/lib/profile'
import {
  sectionBorder,
  sectionCardBase,
  sectionDescription,
  sectionEyebrow,
  sectionHeading,
} from './cardStyles'

type BioCardProps = {
  profile: ProfileCardData
}

export function BioCard({ profile }: BioCardProps) {
  return (
    <article
      className={`${sectionCardBase} overflow-visible py-8 md:grid-cols-[minmax(220px,360px)_1fr] md:py-12`}
    >
      <div className={sectionBorder} aria-hidden="true" />

      <div className="relative aspect-square w-full overflow-visible">
        <div
          className="pointer-events-none absolute -inset-16 z-0 md:-inset-24"
          aria-hidden="true"
        >
          <Image
            src={profile.imageSrc}
            alt=""
            fill
            className="origin-center scale-125 object-contain opacity-55 blur-3xl brightness-125 md:origin-right"
            sizes="(min-width: 768px) 520px, 140vw"
          />
        </div>

        <Image
          src={profile.imageSrc}
          alt={profile.imageAlt}
          fill
          className="relative z-10 origin-center scale-125 object-contain md:origin-right"
          sizes="(min-width: 768px) 360px, 100vw"
          priority
        />
      </div>

      <div className="relative z-20 flex min-h-80 flex-col justify-between p-6 sm:p-8 md:p-12">
        <div className="max-w-2xl">
          <p className={sectionEyebrow}>Profile</p>
          <h2 className={sectionHeading}>{profile.title}</h2>
          <p className={sectionDescription}>{profile.description}</p>
        </div>

        <Link
          href={profile.detailsHref}
          className="self-end inline-flex min-h-11 items-center justify-center rounded-md bg-black px-5 text-sm font-semibold text-white shadow-[0_0_90px_rgba(255,255,255,0.22)] ring-1 ring-white/15 transition-[scale,background-color,box-shadow,--tw-ring-color] duration-150 ease-out hover:bg-zinc-900 hover:shadow-[0_0_34px_rgba(255,255,255,0.34),0_0_78px_rgba(255,255,255,0.20)] hover:ring-white/35 active:scale-[0.96]"
        >
          {profile.more}
        </Link>
      </div>
    </article>
  )
}
