<script setup lang="ts">
import ProfileGrid from './ProfileGrid.vue'
import { profiles } from '@/content'
import home from '@/data/home.json'
import { ArrowRight } from 'lucide-vue-next'
</script>
<template>
  <section class="container-site selection">
    <div class="row-heading">
      <h2>{{ home.featured }} <i>{{ home.profiles }}</i></h2>
      <RouterLink to="/profiles"><span class="hidden sm:inline">{{ home.all }}</span><span class="sm:hidden">{{ home.allShort }}</span> ({{ profiles.length }}) <ArrowRight :size="17" /></RouterLink>
    </div>
    <ProfileGrid :profiles="profiles.slice(0,4)" />
    <div class="story-note">
      <h2>{{ home.storyTitle }}</h2>
      <p>{{ home.story }}</p>
      <RouterLink to="/guide/7">{{ home.read }} <ArrowRight :size="17" /></RouterLink>
    </div>
  </section>
</template>
