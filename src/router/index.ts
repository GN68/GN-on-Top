import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import GalleryView from '@/views/GalleryView.vue'
import GalleryItemView from '@/views/GalleryItemView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import InputView from '@/views/InputView.vue'
import DownloadView from '../views/DownloadView.vue'
import WidgetsView from '@/views/WidgetsView.vue'
import BackgroundGrid from '@/components/backgrounds/BackgroundGrid.vue'
import BackgroundWidgets from '@/components/backgrounds/backgroundWidgets.vue'
import BackgroundAbout from '@/components/backgrounds/backgroundAbout.vue'
import BackgroundAgent from '@/components/backgrounds/BackgroundAgent.vue'
import BackgroundCorrupted from '@/components/backgrounds/BackgroundCorrupted.vue'
import BackgroundBauhaus from '@/components/backgrounds/BackgroundBauhaus.vue'
import BackgroundMissing from '@/components/backgrounds/BackgroundMissing.vue'
import TermsOfServiceView from '@/views/TermsOfServiceView.vue'
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, updateSeoMeta } from '@/utils/seo'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      background: BackgroundBauhaus
    },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: {
      title: 'About',
      description:
        'Learn about GNanimates (GN / GNUI / GN68s, aka Marc) - Filipino 3D digital artist, Blockbench & Figura animator, game developer, and Computer Science student.',
      ogType: 'profile',
      background: BackgroundBauhaus
    },
  },
  {
    path: '/vent',
    name: 'vent',
    component: () => import('../views/KebabView.vue'),
    meta: {
      title: 'Vent',
      description: 'Personal note by GNanimates.',
      robots: 'noindex, nofollow',
      background: BackgroundCorrupted
    },
  },
  {
    path: '/archives',
    name: 'archives',
    component: GalleryView,
    meta: {
      title: 'Archives',
      description:
        'Browse GN’s portfolio archive of 3D character animations, Figura Minecraft avatars, custom resource packs, Godot games, and interactive web projects.',
      background: BackgroundAgent
    },
  },
  {
    path: '/input',
    name: 'input',
    component: InputView,
    meta: {
      title: 'Input',
      description: 'Personal clipboard sync utility.',
      robots: 'noindex, nofollow',
      background: BackgroundAbout
    },
  },
  {
    path: '/widgets',
    name: 'widgets',
    meta: {
      title: 'Widgets',
      description: 'GNUI design system component showcase.',
      robots: 'noindex, nofollow',
      background: BackgroundWidgets
    },
    component: WidgetsView
  },
  {
    path: '/gallery/:id',
    name: 'gallery-item',
    component: GalleryItemView,
    props: true,
    meta: {
      title: 'Gallery',
      robots: 'noindex, nofollow',
      background: BackgroundGrid
    },
  },
  {
    path: '/script',
    name: 'script',
    component: DownloadView,
    meta: {
      title: 'Script',
      description: 'Lua script viewer and downloader.',
      robots: 'noindex, nofollow'
    }
  },
  {
    path: '/tos',
    name: 'termsofservice',
    meta: {
      title: 'Commission Terms & Refund Policy',
      description:
        'Commission Terms of Service, pricing, usage rights, and refund policy for 3D / Figura animations and Lua scripting by GN (GNanimates).',
      background: BackgroundAgent
    },
    component: TermsOfServiceView
  },
  { 
    path: '/:pathMatch(.*)*', 
    name: 'NotFound', 
    component: NotFoundView,
    meta: {
      title: '404 Not Found',
      description: 'The requested page could not be found on GN on Top.',
      robots: 'noindex, nofollow',
      background: BackgroundMissing
    }
  }, // last resort fallback 404
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

router.beforeEach(async (to, from, next) => {
  const isNotFoundRoute =
    to.matched.length === 1 && to.matched[0].name === 'NotFound'

  if (!isNotFoundRoute) {
    return next()
  }

  if (to.fullPath.endsWith('.html')) { // fallback html legacy check lmao
    return next()
  }

  let checkUrl = to.fullPath
  if (checkUrl.endsWith('/')) {
    checkUrl = checkUrl.slice(0, -1)
  }
  checkUrl += '/index.html'

  try {
    const response = await fetch(checkUrl, { method: 'HEAD' })

    if (response.ok) {
      window.location.href = checkUrl
      return
    }

    next()

  } catch (err) {
    next()
  }
})



router.afterEach((to) => {
  const pageTitle = typeof to.meta.title === 'string' ? to.meta.title : undefined
  const description = typeof to.meta.description === 'string' ? to.meta.description : undefined
  const robots = typeof to.meta.robots === 'string' ? to.meta.robots : 'index, follow'
  const ogType = typeof to.meta.ogType === 'string' ? to.meta.ogType : 'website'

  if (to.name === 'archives' && typeof to.query.item === 'string' && to.query.item.trim()) {
    const itemName = to.query.item.trim()
    updateSeoMeta({
      title: itemName,
      description: description || `View ${itemName} in GN’s portfolio archives.`,
      path: `/archives?item=${encodeURIComponent(itemName)}`,
      robots,
      ogType,
    })
    return
  }

  updateSeoMeta({
    title: pageTitle,
    description,
    path: to.path,
    robots,
    ogType,
  })
})

export default router
