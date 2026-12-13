<script setup lang="ts">
import ProfileCard from './ProfileCard.vue'
import type { Profile } from '@/types/content'
defineProps<{ profiles: Profile[] }>()
</script>

<template>
  <ul class="grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-24 lg:pb-24">
    <li v-for="(p, i) in profiles" :key="p.slug" :class="i % 3 === 1 && 'lg:translate-y-24'">
      <div v-reveal="(i % 3) * 120"><ProfileCard :profile="p" :index="i" /></div>
    </li>
  </ul>
</template>
