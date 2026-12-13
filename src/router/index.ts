import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { legal, profiles } from '@/content'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/portfolio', name: 'portfolio', component: () => import('@/views/PortfolioIndexView.vue') },
    {
      path: '/portfolio/:slug', name: 'profile', props: true,
      component: () => import('@/views/PortfolioDetailView.vue'),
      beforeEnter: (to) => profiles.some((p) => p.slug === to.params.slug) || { name: 'not-found', params: { pathMatch: to.path.slice(1).split('/') } }
    },
    { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue') },
    {
      path: '/legal/:page', name: 'legal', props: true,
      component: () => import('@/views/LegalView.vue'),
      beforeEnter: (to) => String(to.params.page) in legal || { name: 'not-found', params: { pathMatch: to.path.slice(1).split('/') } }
    },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue') }
  ],
  scrollBehavior(to, _from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 96 }
    return { top: 0 }
  }
})

export default router
