import games from './games.json'
import webProjects from './web-projects.json'
import resourcePacks from './resource-packs.json'
import avatarsStore from './avatars-store.json'
import avatarsFree from './avatars-free.json'
import privateAvatars from './private-avatars.json'
import animations from './animations.json'
import wallpapers from './wallpapers.json'
import manifest from './manifest.json'

export interface ArchiveItem {
  name?: string
  links?: string[]
  images: string[]
  tags?: string[]
  description?: string[]
}

export interface ArchiveCategory {
  id?: string
  name: string
  description?: string
  columns: number
  items: ArchiveItem[]
}

export const archiveCategories: ArchiveCategory[] = [
  {
    name: 'Avatars Store',
    description: 'Avatars I made for the Figura Mod, that are downloadable, note that some are paid and some are free, check the tags',
    columns: 4,
    items: avatarsStore as unknown as ArchiveItem[]
  },
  {
    name: '3D Animations',
    description: 'Collection of 3D character animations, walk cycles, combat clips, and previz',
    columns: 4,
    items: animations as unknown as ArchiveItem[]
  },
  {
    name: 'Avatars Store',
    description: 'Free Avatars I made for the Figura Mod',
    columns: 3,
    items: avatarsFree as unknown as ArchiveItem[]
  },
  {
    name: 'My Web Projects',
    description: 'online projects you can play around with!',
    columns: 3,
    items: webProjects as unknown as ArchiveItem[]
  },
  {
    name: 'Wallpapers',
    description: 'Click them to view at full screen',
    columns: 1,
    items: wallpapers as unknown as ArchiveItem[]
  },
  {
    name: 'Private Avatars',
    description: 'My Personal Avatars for the Figura mod, or Avatar Commissions that allowed me to display their avatars here, most did not agree',
    columns: 4,
    items: privateAvatars as unknown as ArchiveItem[]
  },
  {
    name: 'My Games',
    description: 'Games I made during game jams! they are all completely free to play',
    columns: 3,
    items: games as unknown as ArchiveItem[]
  },
  {
    name: 'Minecraft Resource Packs',
    description: 'Resource packs I made for Minecraft',
    columns: 3,
    items: resourcePacks as unknown as ArchiveItem[]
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
