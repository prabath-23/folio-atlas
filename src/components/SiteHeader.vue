<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, Search, X } from 'lucide-vue-next'
import BrandLogo from './BrandLogo.vue'
import { navigation } from '@/content'

const open = ref(false)
const route = useRoute()
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') open.value = false }
watch(() => route.fullPath, () => (open.value = false))
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
const isActive = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to.split('#')[0]) && !to.includes('#'))
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-sm">
    <div class="container-site flex h-[var(--header-h)] items-center justify-between gap-6">
      <BrandLogo />
      <nav aria-label="Primary" class="hidden lg:block">
        <ul class="flex items-center gap-1">
          <li v-for="item in navigation.primary" :key="item.to">
            <RouterLink :to="item.to" class="rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-surface hover:text-ink"
              :class="isActive(item.to) ? 'text-primary' : 'text-body'" :aria-current="isActive(item.to) ? 'page' : undefined">{{ item.label }}</RouterLink>
          </li>
        </ul>
      </nav>
      <div class="flex items-center gap-2">
        <RouterLink to="/profiles" class="btn-primary hidden sm:inline-flex"><Search :size="16" aria-hidden="true" />Search profiles</RouterLink>
        <button type="button" class="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-surface lg:hidden"
          :aria-expanded="open" aria-controls="mobile-menu" :aria-label="open ? 'Close menu' : 'Open menu'" @click="open = !open">
          <X v-if="open" :size="22" /><Menu v-else :size="22" />
        </button>
      </div>
    </div>
    <nav v-show="open" id="mobile-menu" aria-label="Mobile" class="border-t border-line bg-white lg:hidden">
      <ul class="container-site py-3">
        <li v-for="item in navigation.primary" :key="item.to">
          <RouterLink :to="item.to" class="block rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-surface">{{ item.label }}</RouterLink>
        </li>
        <li class="px-3 pt-2 pb-2 sm:hidden"><RouterLink to="/profiles" class="btn-primary w-full"><Search :size="16" aria-hidden="true" />Search profiles</RouterLink></li>
      </ul>
    </nav>
  </header>
</template>
