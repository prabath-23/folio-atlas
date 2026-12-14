<script setup lang="ts">
import { Images, MapPin } from 'lucide-vue-next'
import SaveProfile from './SaveProfile.vue'
import { asset } from '@/content'
import type { Profile } from '@/types/content'
import home from '@/data/home.json'
defineProps<{ profile: Profile; headingLevel?: 'h2' | 'h3' }>()
</script>
<template>
  <article class="profile-tile">
    <RouterLink class="portrait-card" :to="'/profiles/'+profile.slug">
      <div class="portrait-frame">
        <img :src="asset(profile.cover.src)" :style="{ objectPosition:profile.cover.position }" :alt="profile.cover.alt" loading="lazy" />
        <span class="photo-count"><Images :size="14" />{{ profile.gallery.length }}<span class="sr-only">{{ home.photos }}</span></span>
      </div>
      <div class="portrait-caption">
        <component :is="headingLevel ?? 'h3'">{{ profile.displayName }}</component>
        <p><MapPin :size="14" />{{ profile.location }} <span>·</span> {{ profile.age }} {{ home.years }}</p>
      </div>
    </RouterLink>
    <SaveProfile :profile="profile" />
  </article>
</template>
