<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Heart, Menu, MessageCircle, X } from 'lucide-vue-next'
import { navigation } from '@/content'
import { shortlist } from '@/composables/shortlist'
import BrandLogo from './BrandLogo.vue'
import home from '@/data/home.json'
const open = ref(false)
const route = useRoute()
const toggle = ref<HTMLButtonElement>()
watch(() => route.fullPath, () => open.value = false)
const links = ref<HTMLElement>()
async function toggleMenu() {
  open.value = !open.value
  await nextTick()
  if (open.value) links.value?.querySelector('a')?.focus({ preventScroll:true })
}
function onFocusOut(event: FocusEvent) {
  if (event.relatedTarget && !(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node)) {
    open.value = false
  }
}
function closeMenu() {
  if (!open.value) return
  open.value = false
  toggle.value?.focus()
}
</script>

<template>
  <header class="site-head" :class="{ overlay: route.name === 'home', expanded: open }" @keydown.esc="closeMenu" @focusout="onFocusOut">
    <div v-if="open" class="menu-shade" @click="closeMenu" aria-hidden="true" />
    <div class="container-site mast">
      <BrandLogo @click="open = false" />
      <nav id="links" ref="links">
        <RouterLink v-for="link in navigation.primary" :key="link.to" :to="link.to" @click="open = false">{{ link.label }}</RouterLink>
        <RouterLink class="mobile-search" to="/booking" @click="open = false">{{ home.search }}</RouterLink>
      </nav>
      <div class="mast-actions">
        <RouterLink @click="open = false" class="saved-link" to="/saved" :aria-label="home.saved + ' (' + shortlist.length + ')'">
          <Heart :size="21"/><span v-if="shortlist.length">{{ shortlist.length }}</span>
        </RouterLink>
        <RouterLink class="search-link" to="/booking"><MessageCircle :size="17" />{{ home.search }}</RouterLink>
        <button ref="toggle" class="menu-toggle" :aria-label="home.menu" aria-controls="links" :aria-expanded="open" @click="toggleMenu">
          <X v-if="open" /><Menu v-else />
        </button>
      </div>
    </div>
  </header>
</template>
