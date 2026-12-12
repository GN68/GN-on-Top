import { createRouter, createWebHistory, RouteRecordInfo, RouteRecordRaw } from 'vue-router'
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
import BackgroundHollow from '@/components/backgrounds/BackgroundHollow.vue'
import BackgroundCorrupted from '@/components/backgrounds/BackgroundCorrupted.vue'
import BackgroundBauhaus from '@/components/backgrounds/BackgroundBauhaus.vue'
import BackgroundMissing from '@/components/backgrounds/BackgroundMissing.vue'
import TermsOfServiceView from '@/views/TermsOfServiceView.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'Home',
      background: BackgroundBauhaus
    },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
     meta: {
      title: 'About',
      background: BackgroundBauhaus
    },
  },
  {
    path: '/vent',
    name: 'vent',
    component: () => import('../views/KebabView.vue'),
    meta: {
      title: 'Vent',
      background: BackgroundCorrupted
    },
  },
  {
    path: '/archives',
    name: 'archives',
    component: GalleryView,
    meta: {
      title: 'Archives',
      background: BackgroundAgent
    },
  },
  {
    path: '/input',
    name: 'input',
    component: InputView,
     meta: {
      title: 'Input',
      background: BackgroundAbout
    },
  },
  {
    path: '/widgets',
    name: 'widgets',
    meta: {
      title: 'Widgets',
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
      background: BackgroundGrid
    },
  },
  {
    path: '/script',
    name: 'script',
    component: DownloadView,
    meta: {
      title: 'Script'
    }
  },
  {
    path: '/tos',
    name: 'termsofservice',
    meta: {
      title: 'Terms of Service',
      background: BackgroundAgent
    },
    component: TermsOfServiceView
  },
  { 
    path: '/:pathMatch(.*)*', 
    name: 'NotFound', 
    component: NotFoundView,
    meta: {
      title: 'Not Found',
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



const BASE_TITLE = 'GN on Top'

router.afterEach((to) => {
  if (to.name === 'archives' && typeof to.query.item === 'string' && to.query.item.trim()) {
    document.title = `${BASE_TITLE} - ${to.query.item.trim()}`
    return
  }

  const pageTitle = typeof to.meta.title === 'string' ? to.meta.title : ''
  document.title = pageTitle ? `${BASE_TITLE} - ${pageTitle}` : BASE_TITLE
})

export default router
