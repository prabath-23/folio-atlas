<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from 'lucide-vue-next'
import { asset, resolveSrcset } from '@/content'
import type { ImageAsset } from '@/types/content'

const props = defineProps<{ images: ImageAsset[]; label: string }>()
const index = defineModel<number | null>({ required: true })

const root = ref<HTMLElement>()
const closeBtn = ref<HTMLButtonElement>()
const isFullscreen = ref(false)
const fsSupported = typeof document !== 'undefined' && !!document.documentElement.requestFullscreen
let returnFocus: HTMLElement | null = null
let touchX = 0

const current = computed(() => (index.value === null ? null : props.images[index.value]))
const go = (d: number) => { if (index.value !== null) index.value = (index.value + d + props.images.length) % props.images.length }
async function close() { if (document.fullscreenElement) await document.exitFullscreen(); index.value = null }
async function toggleFs() {
  if (!root.value) return
  if (document.fullscreenElement) await document.exitFullscreen()
  else await root.value.requestFullscreen().catch(() => {})
}
const onFs = () => (isFullscreen.value = !!document.fullscreenElement)

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && !document.fullscreenElement) close()
  else if (e.key === 'ArrowRight') go(1)
  else if (e.key === 'ArrowLeft') go(-1)
  else if (e.key.toLowerCase() === 'f' && fsSupported) toggleFs()
  else if (e.key === 'Tab' && root.value) {
    const f = root.value.querySelectorAll<HTMLElement>('button')
    const first = f[0], last = f[f.length - 1]
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  }
}

watch(() => index.value !== null, async (open) => {
  if (open) {
    returnFocus = document.activeElement as HTMLElement
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    document.addEventListener('fullscreenchange', onFs)
    await nextTick(); closeBtn.value?.focus()
  } else {
    document.documentElement.style.overflow = ''
    window.removeEventListener('keydown', onKey)
    document.removeEventListener('fullscreenchange', onFs)
    returnFocus?.focus()
  }
})
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.removeEventListener('fullscreenchange', onFs); document.documentElement.style.overflow = '' })
</script>

<template>
  <Teleport to="body">
    <Transition name="lb">
      <div v-if="current" ref="root" role="dialog" aria-modal="true" :aria-label="label"
        class="fixed inset-0 z-50 flex flex-col bg-ink/[0.98] text-paper"
        @touchstart.passive="touchX = $event.touches[0].clientX"
        @touchend="(e) => { const dx = e.changedTouches[0].clientX - touchX; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1) }">
        <div class="flex items-center justify-between px-5 py-4 sm:px-8">
          <p class="text-xs uppercase tracking-[0.24em] text-mute" aria-live="polite">
            <span class="text-gold">{{ String((index ?? 0) + 1).padStart(2, '0') }}</span> / {{ String(images.length).padStart(2, '0') }}
          </p>
          <div class="flex items-center gap-1">
            <button v-if="fsSupported" type="button" class="lb-btn" :aria-label="isFullscreen ? 'Exit fullscreen' : 'View fullscreen'" @click="toggleFs">
              <Minimize2 v-if="isFullscreen" :size="18" :stroke-width="1.25" /><Maximize2 v-else :size="18" :stroke-width="1.25" />
            </button>
            <button ref="closeBtn" type="button" class="lb-btn" aria-label="Close viewer" @click="close"><X :size="22" :stroke-width="1.25" /></button>
          </div>
        </div>
        <div class="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-20 sm:pb-8" @click.self="close">
          <Transition name="swap" mode="out-in">
            <img :key="current.src" :src="asset(current.src)" :srcset="resolveSrcset(current.srcset)" sizes="100vw" :alt="current.alt"
              class="max-h-full max-w-full object-contain" />
          </Transition>
          <button type="button" class="lb-btn lb-nav left-2 sm:left-6" aria-label="Previous image" @click="go(-1)"><ChevronLeft :size="26" :stroke-width="1" /></button>
          <button type="button" class="lb-btn lb-nav right-2 sm:right-6" aria-label="Next image" @click="go(1)"><ChevronRight :size="26" :stroke-width="1" /></button>
        </div>
        <p class="px-5 pb-5 text-center text-sm text-mute sm:px-8">{{ current.alt }}</p>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.lb-btn { display: inline-flex; height: 2.75rem; width: 2.75rem; align-items: center; justify-content: center; color: var(--color-paper); transition: color .3s; }
.lb-btn:hover { color: var(--color-gold); }
.lb-nav { position: absolute; top: 50%; transform: translateY(-50%); border: 1px solid var(--color-line); background: rgb(13 13 13 / .6); }
.lb-enter-active, .lb-leave-active { transition: opacity .4s var(--ease-editorial); }
.lb-enter-from, .lb-leave-to { opacity: 0; }
.swap-enter-active, .swap-leave-active { transition: opacity .35s var(--ease-editorial), transform .5s var(--ease-editorial); }
.swap-enter-from { opacity: 0; transform: scale(.985); }
.swap-leave-to { opacity: 0; }
</style>
