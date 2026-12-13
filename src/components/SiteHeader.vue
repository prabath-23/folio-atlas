<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X } from 'lucide-vue-next'
import BrandMark from './BrandMark.vue'
import { navigation, site } from '@/content'

const open = ref(false)
const scrolled = ref(false)
const route = useRoute()
const toggle = ref<HTMLButtonElement>()
const drawer = ref<HTMLElement>()

const onScroll = () => (scrolled.value = window.scrollY > 24)
const onKey = (e: KeyboardEvent) => {
  if (!open.value) return
  if (e.key === 'Escape') close()
  if (e.key === 'Tab' && drawer.value) {
    const f = drawer.value.querySelectorAll<HTMLElement>('a, button')
    const first = f[0], last = f[f.length - 1]
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  }
}
function close() { open.value = false; toggle.value?.focus() }

watch(() => route.fullPath, () => (open.value = false))
watch(open, async (v) => {
  document.documentElement.style.overflow = v ? 'hidden' : ''
  if (v) { await nextTick(); drawer.value?.querySelector<HTMLElement>('a')?.focus() }
})
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('keydown', onKey) })
onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = '' })
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,padding] duration-500"
    :class="scrolled || open ? 'border-b border-line bg-ink/95 py-4' : 'border-b border-transparent py-6 lg:py-8'"
  >
    <div class="container-editorial flex items-center justify-between gap-6">
      <BrandMark />
      <nav aria-label="Primary" class="hidden md:block">
        <ul class="flex items-center gap-10">
          <li v-for="item in navigation.primary" :key="item.to">
            <RouterLink :to="item.to" class="link-underline pb-1 text-[0.75rem] uppercase tracking-[0.24em] text-paper/80 transition-colors hover:text-paper [&.router-link-exact-active]:text-paper">
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>
      <button
        ref="toggle"
        type="button"
        class="-mr-2 inline-flex h-11 w-11 items-center justify-center text-paper md:hidden"
        :aria-expanded="open"
        aria-controls="mobile-drawer"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        @click="open = !open"
      >
        <X v-if="open" :size="22" :stroke-width="1.25" />
        <Menu v-else :size="22" :stroke-width="1.25" />
      </button>
    </div>

    <Transition name="drawer">
      <div v-if="open" id="mobile-drawer" ref="drawer" role="dialog" aria-modal="true" aria-label="Site menu"
        class="fixed inset-x-0 bottom-0 top-[73px] z-40 flex flex-col justify-between overflow-y-auto border-t border-line bg-ink px-5 pb-10 pt-10 sm:px-8 md:hidden">
        <nav aria-label="Mobile">
          <ol class="space-y-2">
            <li v-for="(item, i) in navigation.primary" :key="item.to" class="drawer-item" :style="{ '--i': i }">
              <RouterLink :to="item.to" class="flex items-baseline gap-5 py-2 font-display text-5xl font-light text-paper">
                <span class="font-sans text-[0.6875rem] tracking-[0.2em] text-gold">0{{ i + 1 }}</span>{{ item.label }}
              </RouterLink>
            </li>
          </ol>
        </nav>
        <div class="space-y-2 border-t border-line pt-6 text-sm text-mute">
          <p>{{ site.brand.tagline }}</p>
          <p>{{ site.brand.location }}</p>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.drawer-enter-active, .drawer-leave-active { transition: opacity .45s var(--ease-editorial); }
.drawer-enter-from, .drawer-leave-to { opacity: 0; }
.drawer-enter-active .drawer-item { animation: rise .8s var(--ease-editorial) both; animation-delay: calc(var(--i) * 70ms + 80ms); }
@keyframes rise { from { opacity: 0; transform: translateY(18px); } }
</style>
