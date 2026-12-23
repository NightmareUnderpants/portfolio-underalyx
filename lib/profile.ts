export type ProfileCardData = {
  title: string
  description: string
  imageAlt: string
  imageSrc: string
  detailsHref: string
  more: string
}

export const profileCard: ProfileCardData = {
  title: 'Who is Under Alyx?',
  description:
    'Game developer, musician, programmer, and artist exploring atmospheric interactive worlds, tools, sound, and visual identity.',
  imageAlt: 'Under Alyx portrait placeholder',
  imageSrc: '/main/profile-avatar-old.png',
  detailsHref: '/about',
  more: 'Details',
}
