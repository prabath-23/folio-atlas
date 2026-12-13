<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { ChevronLeft, ChevronRight, X } from 'lucide-vue-next'
import { asset, resolveSrcset } from '@/content'
import type { ImageAsset } from '@/types/content'

const props = defineProps<{ images: ImageAsset[]; label: string }>()
const index = defineModel<number | null>({ required: true })
const root = ref<HTMLElement>()
const closeBtn = ref<HTMLButtonElement>()
let returnFocus: HTMLElement | null = null
let touchX = 0

const current = computed(() => (index.value === null ? null : props.images[index.value]))
const go = (d: number) => { if (index.value !== null) index.value = (index.value + d + props.images.length) % props.images.length }
const close = () => (index.value = null)
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowRight') go(1)
  else if (e.key === 'ArrowLeft') go(-1)
  else if (e.key === 'Tab' && root.value) {
    const f = root.value.querySelectorAll<HTMLElement>('button'); const first = f[0], last = f[f.length - 1]
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  }
}
watch(() => index.value !== null, async (open) => {
  if (open) { returnFocus = document.activeElement as HTMLElement; document.documentElement.style.overflow = 'hidden'; window.addEventListener('keydown', onKey); await nextTick(); closeBtn.value?.focus() }
  else { document.documentElement.style.overflow = ''; window.removeEventListener('keydown', onKey); returnFocus?.focus() }
})
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = '' })
</script>

<template>
  <Teleport to="body">
    <div v-if="current" ref="root" role="dialog" aria-modal="true" :aria-label="label" class="fixed inset-0 z-50 flex flex-col bg-black/90"
      @touchstart.passive="touchX = $event.touches[0].clientX"
      @touchend="(e) => { const dx = e.changedTouches[0].clientX - touchX; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1) }">
      <div class="flex items-center justify-between px-4 py-3 text-white">
        <p class="text-sm" aria-live="polite">{{ (index ?? 0) + 1 }} / {{ images.length }}</p>
        <button ref="closeBtn" type="button" class="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10" aria-label="Close viewer" @click="close"><X :size="24" /></button>
      </div>
      <div class="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-16" @click.self="close">
        <img :key="current.src" :src="asset(current.src)" :srcset="resolveSrcset(current.srcset)" sizes="100vw" :alt="current.alt" class="max-h-full max-w-full rounded-lg object-contain" />
        <button type="button" class="lb-nav left-2 sm:left-4" aria-label="Previous image" @click="go(-1)"><ChevronLeft :size="24" /></button>
        <button type="button" class="lb-nav right-2 sm:right-4" aria-label="Next image" @click="go(1)"><ChevronRight :size="24" /></button>
      </div>
      <p class="px-4 pb-4 text-center text-sm text-gray-300">{{ current.alt }}</p>
    </div>
  </Teleport>
</template>

<style scoped>
.lb-nav { position: absolute; top: 50%; transform: translateY(-50%); display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: 9999px; background: #fff; color: var(--color-ink); }
.lb-nav:hover { background: var(--color-accent); }
</style>
