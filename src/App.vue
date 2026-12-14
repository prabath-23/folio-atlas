<script setup lang="ts">
import { site } from '@/content'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>

<template>
 <div class="directory">
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-white">{{ site.skip }}</a>
  <SiteHeader />
  <main id="main" tabindex="-1" class="outline-none">
    <RouterView v-slot="{ Component, route }"><component :is="Component" :key="route.path" /></RouterView>
  </main>
  <SiteFooter />
 </div>
</template>
