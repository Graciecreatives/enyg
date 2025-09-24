import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/Home.vue'),
      meta: { title: 'Eny-gma Travels & Tours | Home', description: 'Discover flights, hotels, visas, and curated tours. Plan your perfect trip with Eny-gma Travels & Tours.' },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/About.vue'),
      meta: { title: 'About Us | Eny-gma Travels & Tours', description: 'Learn about Eny-gma Travels & Tours—our mission, team, and trusted global partners.' },
    },
    {
      path: '/services',
      name: 'services',
      component: () => import('../views/Services.vue'),
      meta: { title: 'Our Services | Eny-gma Travels & Tours', description: 'Flight booking, hotel reservations, visa support, tours, insurance, and corporate travel.' },
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/Contact.vue'),
      meta: { title: 'Contact | Eny-gma Travels & Tours', description: 'Get in touch with Eny-gma Travels & Tours for quotes and travel assistance.' },
    },
  ],
})

function upsertTag(selector, createEl) {
  const existing = document.head.querySelector(selector)
  if (existing) return existing
  const el = createEl()
  document.head.appendChild(el)
  return el
}

router.afterEach((to) => {
  if (to.meta && to.meta.title) {
    document.title = to.meta.title
  }

  const desc = to.meta && to.meta.description ? String(to.meta.description) : ''
  if (desc) {
    const metaDesc = upsertTag('meta[name="description"]', () => {
      const el = document.createElement('meta')
      el.setAttribute('name', 'description')
      return el
    })
    metaDesc.setAttribute('content', desc)
  }

  const url = window.location.origin + to.fullPath
  const canonical = upsertTag('link[rel="canonical"]', () => {
    const el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    return el
  })
  canonical.setAttribute('href', url)

  const ogTitle = upsertTag('meta[property="og:title"]', () => {
    const el = document.createElement('meta')
    el.setAttribute('property', 'og:title')
    return el
  })
  ogTitle.setAttribute('content', to.meta?.title || 'Eny-gma Travels & Tours')

  const ogDesc = upsertTag('meta[property="og:description"]', () => {
    const el = document.createElement('meta')
    el.setAttribute('property', 'og:description')
    return el
  })
  ogDesc.setAttribute('content', desc)

  const ogUrl = upsertTag('meta[property="og:url"]', () => {
    const el = document.createElement('meta')
    el.setAttribute('property', 'og:url')
    return el
  })
  ogUrl.setAttribute('content', url)

  const ogType = upsertTag('meta[property="og:type"]', () => {
    const el = document.createElement('meta')
    el.setAttribute('property', 'og:type')
    return el
  })
  ogType.setAttribute('content', 'website')

  const twitterCard = upsertTag('meta[name="twitter:card"]', () => {
    const el = document.createElement('meta')
    el.setAttribute('name', 'twitter:card')
    return el
  })
  twitterCard.setAttribute('content', 'summary_large_image')
})

export default router
