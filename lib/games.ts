export type GameGalleryItem = {
  title: string
  description: string
  imageAlt: string
  imageSrc: string
}

export type GamesCardData = {
  eyebrow: string
  title: string
  description: string
  items: GameGalleryItem[]
}

export const gamesCard: GamesCardData = {
  eyebrow: 'Interactive worlds',
  title: 'Games',
  description:
    'Explore different worlds: from a realistic surreal realm with PERCEPTUAL demons to the story of a paranoid girl searching for calm after past relationships.',
  items: [
    {
      title: 'PERCEPTUAL',
      description: 'A surreal world where perception becomes a hostile force.',
      imageAlt: 'Abstract surreal game world',
      imageSrc: '/main/games/perceptual.jpg',
    },
    {
      title: 'Walk Me Home',
      description: 'A paranoid, intimate story about fear, memory, and recovery.',
      imageAlt: 'Minimal dark room scene',
      imageSrc: '/main/games/walk-me-home.png',
    },
  ],
}
