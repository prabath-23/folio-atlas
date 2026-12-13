import { createRouter, createWebHistory, type RouteLocationNormalized } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { categories, legal, profiles } from '@/content'

const notFound = (to: RouteLocationNormalized) => ({ name: 'not-found', params: { pathMatch: to.path.slice(1).split('/') } })

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/profiles', name: 'profiles', component: () => import('@/views/ProfilesView.vue') },
    { path: '/profiles/:slug', name: 'profile', props: true, component: () => import('@/views/ProfileDetailView.vue'),
      beforeEnter: (to) => profiles.some((p) => p.slug === to.params.slug) || notFound(to) },
    { path: '/categories', name: 'categories', component: () => import('@/views/CategoriesView.vue') },
    { path: '/categories/:category', name: 'category', props: true, component: () => import('@/views/ProfilesView.vue'),
      beforeEnter: (to) => categories.some((c) => c.slug === to.params.category) || notFound(to) },
    { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue') },
    { path: '/legal/:page', name: 'legal', props: true, component: () => import('@/views/LegalView.vue'),
      beforeEnter: (to) => String(to.params.page) in legal || notFound(to) },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue') }
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash }
    if (to.path === from.path) return false // filter changes keep scroll position
    return { top: 0 }
  }
})

export default router
