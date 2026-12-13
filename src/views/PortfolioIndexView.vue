<script setup lang="ts">
import ProfileGrid from '@/components/ProfileGrid.vue'
import { profiles, site } from '@/content'
import { useMeta } from '@/composables/useMeta'
useMeta({ title: site.portfolioPage.title, description: site.portfolioPage.description })
</script>

<template>
  <section class="container-editorial pt-36 lg:pt-48">
    <div class="grid gap-8 border-b border-line pb-12 md:grid-cols-12 md:items-end">
      <h1 class="display-xl md:col-span-7">{{ site.portfolioPage.title }}</h1>
      <div class="md:col-span-4 md:col-start-9">
        <p class="eyebrow">{{ profiles.length }} represented</p>
        <p class="lede mt-4">{{ site.portfolioPage.intro }}</p>
      </div>
    </div>
    <div class="mt-16 lg:mt-24"><ProfileGrid :profiles="profiles" /></div>
  </section>
</template>
