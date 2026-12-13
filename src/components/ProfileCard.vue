<script setup lang="ts">
import { MapPin } from 'lucide-vue-next'
import SmartImage from './SmartImage.vue'
import { categoryName } from '@/content'
import type { Profile } from '@/types/content'
defineProps<{ profile: Profile; headingLevel?: 'h2' | 'h3' }>()
</script>

<template>
  <article class="card group relative flex h-full flex-col">
    <SmartImage :image="profile.cover" ratio="4 / 5" zoom sizes="(min-width: 1024px) 25vw, 50vw" />
    <div class="flex flex-1 flex-col p-3 sm:p-4">
      <p class="text-xs font-semibold uppercase tracking-wide text-primary">{{ categoryName(profile.category) }}</p>
      <component :is="headingLevel ?? 'h3'" class="mt-1 text-base font-bold sm:text-lg">
        <RouterLink :to="`/profiles/${profile.slug}`" class="after:absolute after:inset-0 group-hover:text-primary">{{ profile.displayName }}</RouterLink>
      </component>
      <p class="mt-1 flex items-center gap-1 text-sm text-muted"><MapPin :size="14" aria-hidden="true" />{{ profile.location }}</p>
      <ul class="mt-3 hidden flex-wrap gap-1.5 lg:flex" aria-label="Skills"><li v-for="s in profile.skills" :key="s" class="chip">{{ s }}</li></ul>
    </div>
  </article>
</template>
