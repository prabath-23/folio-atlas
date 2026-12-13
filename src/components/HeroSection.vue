<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import SmartImage from './SmartImage.vue'
import { site } from '@/content'
const hero = site.hero
</script>

<template>
  <section class="relative pt-28 lg:pt-36" aria-labelledby="hero-title">
    <div class="container-editorial grid gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
      <div class="flex flex-col justify-between gap-10 md:col-span-7 md:py-6">
        <div>
          <p class="eyebrow hero-rise" style="--d: 0ms">{{ hero.eyebrow }}</p>
          <h1 id="hero-title" class="display-xl mt-8 max-w-[11ch] hero-rise text-balance" style="--d: 120ms">{{ hero.headline }}</h1>
        </div>
        <div class="grid gap-8 hero-rise lg:grid-cols-7" style="--d: 260ms">
          <p class="lede max-w-md lg:col-span-4">{{ hero.intro }}</p>
          <div class="lg:col-span-3 lg:self-end lg:justify-self-end">
            <RouterLink :to="hero.cta.to" class="btn-line group">
              {{ hero.cta.label }}
              <ArrowRight :size="16" :stroke-width="1.25" class="transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
            </RouterLink>
          </div>
        </div>
      </div>
      <figure class="hero-image md:col-span-5">
        <SmartImage :image="hero.image" ratio="4 / 5" eager sizes="(min-width: 768px) 42vw, 100vw" />
        <figcaption class="mt-4 flex justify-between text-xs uppercase tracking-[0.2em] text-mute">
          <span>{{ hero.caption }}</span><span class="text-gold">{{ site.brand.established }}</span>
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.hero-rise { animation: rise 1.3s var(--ease-editorial) both; animation-delay: var(--d); }
.hero-image { animation: unveil 1.8s var(--ease-editorial) both; animation-delay: 150ms; }
@keyframes rise { from { opacity: 0; transform: translateY(24px); } }
@keyframes unveil { from { opacity: 0; clip-path: inset(8% 0 0 0); } to { opacity: 1; clip-path: inset(0); } }
</style>
