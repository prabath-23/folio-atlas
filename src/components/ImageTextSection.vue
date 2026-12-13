<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import SmartImage from './SmartImage.vue'
import type { SplitContent } from '@/types/content'
withDefaults(defineProps<{ content: SplitContent; reverse?: boolean; headingLevel?: 'h1' | 'h2' }>(), { reverse: false, headingLevel: 'h2' })
</script>

<template>
  <div class="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
    <SmartImage :image="content.image" ratio="4 / 3" rounded :class="reverse && 'lg:order-2'" sizes="(min-width: 1024px) 50vw, 100vw" />
    <div>
      <p class="eyebrow">{{ content.eyebrow }}</p>
      <component :is="headingLevel" class="h2 mt-2 text-balance">{{ content.title }}</component>
      <p v-for="(p, i) in content.body" :key="i" class="mt-4">{{ p }}</p>
      <ul class="mt-5 space-y-2.5">
        <li v-for="pt in content.points" :key="pt" class="flex items-start gap-2.5">
          <span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary-soft text-primary"><Check :size="13" :stroke-width="3" aria-hidden="true" /></span>{{ pt }}
        </li>
      </ul>
      <RouterLink :to="content.cta.to" class="btn-outline mt-7">{{ content.cta.label }}</RouterLink>
    </div>
  </div>
</template>
