import games from './games.json'
import webProjects from './web-projects.json'
import resourcePacks from './resource-packs.json'
import avatarsStore from './avatars-store.json'
import avatarsFree from './avatars-free.json'
import privateAvatars from './private-avatars.json'
import animations from './animations.json'
import wallpapers from './wallpapers.json'
import manifest from './manifest.json'

const JSDELIVR_ANIMATIONS_BASE =
  'https://cdn.jsdelivr.net/gh/GN68/GN-on-Top@master/cdn/animations/'
const JSDELIVR_WALLPAPERS_BASE =
  'https://cdn.jsdelivr.net/gh/GN68/GN-on-Top@master/cdn/wallpapers/'

function resolveMediaUrl(url: string): string {
  if (!import.meta.env.DEV) {
    if (url.startsWith('/animations/')) {
      return JSDELIVR_ANIMATIONS_BASE + url.slice('/animations/'.length)
    }
    if (url.startsWith('/wallpapers/')) {
      return JSDELIVR_WALLPAPERS_BASE + url.slice('/wallpapers/'.length)
    }
  }
  return url
}

function withResolvedMedia(items: unknown[]): ArchiveItem[] {
  return (items as ArchiveItem[]).map((item) => ({
    ...item,
    images: (item.images || []).map(resolveMediaUrl),
    ...(item.links ? { links: item.links.map(resolveMediaUrl) } : {}),
  }))
}

export interface ArchiveItem {
  name?: string
  links?: string[]
  images: string[]
  tags?: string[]
  description?: string[]
}

export type ArchiveGroup = 'avatars' | 'games' | 'tools' | 'hidden' | 'wallpapers'

export interface ArchiveCategory {
  id: string
  group: ArchiveGroup
  name: string
  description?: string
  columns: number
  items: ArchiveItem[]
}

export const archiveCategories: ArchiveCategory[] = [
  {
    id: 'avatars-store',
    group: 'avatars',
    name: 'Avatars Store',
    description: 'Avatars I made for the Figura Mod, that are downloadable, note that some are paid and some are free, check the tags',
    columns: 4,
    items: withResolvedMedia(avatarsStore)
  },
  {
    id: 'animations',
    group: 'avatars',
    name: '3D Animations',
    description: 'Collection of 3D character animations, walk cycles, combat clips, and previz',
    columns: 4,
    items: withResolvedMedia(animations)
  },
  {
    id: 'avatars-free',
    group: 'avatars',
    name: 'Free Avatars',
    description: 'Free Avatars I made for the Figura Mod',
    columns: 3,
    items: withResolvedMedia(avatarsFree)
  },
  {
    id: 'private-avatars',
    group: 'avatars',
    name: 'Private Avatars',
    description: 'My Personal Avatars for the Figura mod, or Avatar Commissions that allowed me to display their avatars here, most did not agree',
    columns: 4,
    items: withResolvedMedia(privateAvatars)
  },
  {
    id: 'games',
    group: 'games',
    name: 'My Games',
    description: 'Games I made during game jams! They are all completely free to play',
    columns: 3,
    items: withResolvedMedia(games)
  },
  {
    id: 'web-projects',
    group: 'tools',
    name: 'Web Projects & Tools',
    description: 'Interactive online projects, sandboxes, and browser tools you can play around with!',
    columns: 3,
    items: withResolvedMedia(webProjects)
  },
  {
    id: 'wallpapers',
    group: 'wallpapers',
    name: 'Wallpapers',
    description: 'Click them to view at full screen',
    columns: 2,
    items: withResolvedMedia(wallpapers)
  },
  {
    id: 'resource-packs',
    group: 'hidden',
    name: 'Minecraft Resource Packs',
    description: 'Resource packs I made for Minecraft',
    columns: 3,
    items: withResolvedMedia(resourcePacks)
  },
]

export {
  games,
  webProjects,
  resourcePacks,
  avatarsStore,
  privateAvatars,
  animations,
  wallpapers,
  manifest
}
