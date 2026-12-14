<script setup lang="ts">
import { Heart } from 'lucide-vue-next'
import { shortlist, toggleSaved } from '@/composables/shortlist'
import home from '@/data/home.json'
import type { Profile } from '@/types/content'
defineProps<{ profile: Profile }>()
</script>
<template>
  <button class="save-profile" :aria-label="home.save + ' ' + profile.displayName" :aria-pressed="shortlist.includes(profile.slug)" @click="toggleSaved(profile.slug)">
    <Heart :size="19" aria-hidden="true" />
  </button>
</template>
