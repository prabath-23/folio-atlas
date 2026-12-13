<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import SmartImage from './SmartImage.vue'
import type { Profile } from '@/types/content'
defineProps<{ profile: Profile; index: number }>()
</script>

<template>
  <article class="group relative">
    <RouterLink :to="`/portfolio/${profile.slug}`" class="block" :aria-label="`View portfolio: ${profile.displayName}`">
      <div class="relative">
        <SmartImage :image="profile.cover" ratio="4 / 5" zoom sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
        <div class="pointer-events-none absolute inset-0 border border-gold/0 transition-colors duration-700 group-hover:border-gold/50" aria-hidden="true" />
      </div>
      <div class="mt-5 flex items-start justify-between gap-4">
        <div>
          <p class="text-[0.6875rem] uppercase tracking-[0.24em] text-mute">
            <span class="text-gold">{{ String(index + 1).padStart(2, '0') }}</span> · {{ profile.discipline }}
          </p>
          <h3 class="mt-2 text-[2rem] sm:text-[2.25rem]">{{ profile.displayName }}</h3>
        </div>
        <ArrowUpRight :size="20" :stroke-width="1" class="mt-1 shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
      </div>
      <p class="mt-3 max-w-sm text-sm text-mute">{{ profile.summary }}</p>
      <span class="mt-5 inline-block border-b border-gold/40 pb-1 text-[0.6875rem] uppercase tracking-[0.24em] text-paper transition-colors group-hover:border-gold">View Portfolio</span>
    </RouterLink>
  </article>
</template>
