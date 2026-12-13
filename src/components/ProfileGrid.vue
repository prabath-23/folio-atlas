<script setup lang="ts">
import ProfileCard from './ProfileCard.vue'
import type { Profile } from '@/types/content'
defineProps<{ profiles: Profile[]; headingLevel?: 'h2' | 'h3' }>()
</script>

<template>
  <ul class="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-5">
    <li v-for="p in profiles" :key="p.slug"><ProfileCard :profile="p" :heading-level="headingLevel" /></li>
  </ul>
</template>
