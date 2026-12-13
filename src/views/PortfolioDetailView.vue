<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import SmartImage from '@/components/SmartImage.vue'
import MasonryGallery from '@/components/MasonryGallery.vue'
import { profiles } from '@/content'
import { useMeta } from '@/composables/useMeta'

const props = defineProps<{ slug: string }>()
const idx = computed(() => profiles.findIndex((p) => p.slug === props.slug))
const profile = computed(() => profiles[idx.value]!)
const prev = computed(() => profiles[(idx.value - 1 + profiles.length) % profiles.length])
const next = computed(() => profiles[(idx.value + 1) % profiles.length])

useMeta(() => ({ title: profile.value.displayName, description: profile.value.summary, image: profile.value.cover.src, type: 'profile', path: `/portfolio/${profile.value.slug}` }))
</script>

<template>
  <article :key="profile.slug">
    <header class="container-editorial pt-28 lg:pt-36">
      <nav aria-label="Breadcrumb" class="mb-10 text-[0.6875rem] uppercase tracking-[0.24em] text-mute">
        <RouterLink to="/portfolio" class="link-underline hover:text-paper">Portfolio</RouterLink>
        <span class="mx-3 text-gold" aria-hidden="true">/</span><span aria-current="page">{{ profile.displayName }}</span>
      </nav>
      <div class="grid gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
        <div class="cover md:col-span-7 lg:col-span-7">
          <SmartImage :image="profile.cover" ratio="4 / 5" eager sizes="(min-width: 768px) 58vw, 100vw" />
        </div>
        <div class="flex flex-col md:col-span-5 md:pt-4">
          <p class="eyebrow">{{ String(idx + 1).padStart(2, '0') }} · {{ profile.discipline }}</p>
          <h1 class="display-lg mt-6 text-balance">{{ profile.displayName }}</h1>
          <p class="mt-8 font-display text-[1.5rem] italic leading-snug text-paper/90">{{ profile.summary }}</p>
          <div class="mt-8 space-y-5 text-mute"><p v-for="(b, i) in profile.biography" :key="i">{{ b }}</p></div>

          <dl class="mt-auto grid gap-10 border-t border-line pt-10 max-md:mt-12 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            <div>
              <dt class="eyebrow">Experience</dt>
              <dd>
                <ul class="mt-5 space-y-4 text-sm">
                  <li v-for="e in profile.experience" :key="e.title" class="grid grid-cols-[3.25rem_1fr] gap-2">
                    <span class="text-gold">{{ e.year }}</span><span class="text-paper/85">{{ e.title }}</span>
                  </li>
                </ul>
              </dd>
            </div>
            <div>
              <dt class="eyebrow">Languages</dt>
              <dd><ul class="mt-5 space-y-2 text-sm text-paper/85"><li v-for="l in profile.languages" :key="l">{{ l }}</li></ul></dd>
            </div>
          </dl>
        </div>
      </div>
    </header>

    <section class="container-editorial mt-28 lg:mt-40" aria-labelledby="gallery-title">
      <div class="mb-12 flex items-end justify-between gap-6 border-t border-line pt-8">
        <h2 id="gallery-title" class="display-md">Selected work</h2>
        <p class="text-xs uppercase tracking-[0.24em] text-mute">{{ profile.gallery.length }} images</p>
      </div>
      <MasonryGallery :images="profile.gallery" :label="`${profile.displayName} gallery viewer`" />
    </section>

    <nav class="container-editorial mt-28 lg:mt-40" aria-label="More portfolios">
      <div class="grid border-y border-line sm:grid-cols-2">
        <RouterLink :to="`/portfolio/${prev.slug}`" class="group flex items-center gap-5 py-10 sm:border-r sm:border-line sm:pr-8" rel="prev">
          <ArrowLeft :size="20" :stroke-width="1" class="shrink-0 text-gold transition-transform duration-500 group-hover:-translate-x-1" aria-hidden="true" />
          <span><span class="eyebrow block">Previous</span><span class="mt-2 block font-display text-3xl sm:text-4xl">{{ prev.displayName }}</span></span>
        </RouterLink>
        <RouterLink :to="`/portfolio/${next.slug}`" class="group flex items-center justify-end gap-5 border-t border-line py-10 text-right sm:border-t-0 sm:pl-8" rel="next">
          <span><span class="eyebrow block">Next</span><span class="mt-2 block font-display text-3xl sm:text-4xl">{{ next.displayName }}</span></span>
          <ArrowRight :size="20" :stroke-width="1" class="shrink-0 text-gold transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
        </RouterLink>
      </div>
    </nav>
  </article>
</template>

<style scoped>
.cover { animation: unveil 1.6s var(--ease-editorial) both; }
@keyframes unveil { from { opacity: 0; clip-path: inset(6% 0 0 0); } to { opacity: 1; clip-path: inset(0); } }
</style>
