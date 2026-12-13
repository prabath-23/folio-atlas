<script setup lang="ts">
import { site } from '@/content'
</script>

<template>
  <RouterLink to="/" class="flex items-center gap-2.5" :aria-label="`${site.brand.name} home`">
    <span class="grid h-9 w-9 place-items-center rounded-lg bg-primary text-sm font-extrabold text-white" aria-hidden="true">F</span>
    <span class="text-lg font-extrabold tracking-tight text-ink">{{ site.brand.name }}</span>
  </RouterLink>
</template>
