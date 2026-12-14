import { createRouter, createWebHistory, type RouteLocationNormalized } from 'vue-router'
import guides from '@/data/guides.json'
import HomeView from '@/views/HomeView.vue'
import { categories, legal, profiles } from '@/content'

const notFound = (to: RouteLocationNormalized) => ({ name: 'not-found', params: { pathMatch: to.path.slice(1).split('/') } })

const directoryPage = () => import('@/views/DirectoryPage.vue')
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path:'/gallery', redirect:'/profiles' },
    { path:'/escorts', redirect:'/profiles?group=listings' },
    { path:'/locations', redirect:'/areas' },
    { path:'/contact-us', redirect:'/booking' },
    { path:'/blog', redirect:'/guide' },
    ...['areas','booking','guide','faq'].map(name => ({ path:'/'+name, name, component:directoryPage })),
    { path:'/guide/:id', name:'chapter', component:directoryPage, beforeEnter:to=>!!guides[Number(to.params.id)-1] || notFound(to) },
    { path: '/', name: 'home', component: HomeView },
    { path: '/saved', name: 'saved', component: () => import('@/views/ProfilesView.vue') },
    { path: '/profiles', name: 'profiles', component: () => import('@/views/ProfilesView.vue') },
    { path: '/profiles/:slug', name: 'profile', props: true, component: () => import('@/views/ProfileDetailView.vue'),
      beforeEnter: (to) => {
        const match = profiles.find(p => p.sourcePath === to.path)
        if (match && match.slug !== to.params.slug) return '/profiles/'+match.slug
        return profiles.some(p => p.slug === to.params.slug) || notFound(to)
      } },
    { path: '/categories', name: 'categories', component: () => import('@/views/CategoriesView.vue') },
    { path: '/categories/:category', component: () => import('@/views/CategoriesView.vue'), beforeEnter:to=> categories.some(c => c.slug === to.params.category) || '/categories' },
    { path: '/about', redirect: to => to.hash==='#faq' ? '/faq' : '/guide' },
    { path: '/legal/:page', name: 'legal', props: true, component: () => import('@/views/LegalView.vue'),
      beforeEnter: (to) => String(to.params.page) in legal || notFound(to) },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue') }
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash }
    if (to.path === from.path && to.query.page === from.query.page) return false // filter changes keep scroll position
    return { top: 0 }
  }
})

export default router
