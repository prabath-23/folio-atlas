<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { asset, site } from '@/content'
const hero = site.hero
const current = ref(0)
const slide = computed(() => hero.slides[current.value])
function move(step: number) {
  current.value = (current.value + step + hero.slides.length) % hero.slides.length
}
let startX = 0
function swipe(e: TouchEvent) {
  const delta = e.changedTouches[0].clientX - startX
  if (Math.abs(delta) > 60) move(delta < 0 ? 1 : -1)
}
</script>

<template>
  <section class="cover" @touchstart.passive="startX = $event.touches[0].clientX" @touchend.passive="swipe">
    <div class="cover-art">
      <img :class="{ 'lead-photo': current === 0 }" :src="asset(slide.image.src)" :alt="slide.image.alt" fetchpriority="high"
        :style="{ '--position': slide.position, '--mobile': slide.mobile }" />
    </div>
    <div class="container-site stage">
      <div class="cover-copy">
        <p class="edition">{{ hero.eyebrow }}</p>
        <h1>{{ hero.headline }} <i>{{ hero.accent }}</i></h1>
        <p class="description">{{ hero.intro }}</p>
        <div class="actions">
          <RouterLink class="primary-action" to="/profiles">{{ hero.action }}<ArrowRight :size="18" /></RouterLink>
          <RouterLink class="secondary-action" to="/booking">{{ hero.more }}<ArrowUpRight :size="17" /></RouterLink>
        </div>
      </div>
      <div class="frames">
        <button :aria-label="hero.previous" @click="move(-1)"><ChevronLeft :size="20" /></button>
        <div class="frame-position" aria-live="polite">
          <b>{{ String(current+1).padStart(2,'0') }}</b>
          <span><span :style="{width: ((current+1)/hero.slides.length)*100+'%'}" /></span>
          {{ String(hero.slides.length).padStart(2,'0') }}
        </div>
        <button :aria-label="hero.next" @click="move(1)"><ChevronRight :size="20" /></button>
      </div>
    </div>
  </section>
</template>
