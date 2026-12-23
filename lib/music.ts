export type MusicCardData = {
  eyebrow: string
  title: string
  description: string
  playLabel: string
  stopLabel: string
  tracks: MusicTrack[]
}

export type MusicTrack = {
  title: string
  audioSrc: string
  coverSrc?: string
}

export const musicCard: MusicCardData = {
  eyebrow: 'Sound design',
  title: 'Music',
  description:
    'Atmospheric tracks, distorted textures, and emotional soundscapes for games, stories, and visual worlds.',
  playLabel: 'Play',
  stopLabel: 'Stop',
  tracks: [
    {
      title: 'Moscow',
      audioSrc: '/audio/Under%20Alyx%20-%20moscow.mp3',
      coverSrc: '/main/music/moscow-cover.jpg'
    },
    {
      title: 'Call of Death',
      audioSrc: '/audio/call%20of%20death.mp3',
      coverSrc: '/main/music/moscow-cover.jpg'
    },
    {
      title: 'Lostest Thing',
      audioSrc: '/audio/underalyx%20-%20lostest%20thing%20%28DEMO%29.mp3',
      coverSrc: '/main/music/lostest-thing-cover.jpg'
    },
  ],
}
