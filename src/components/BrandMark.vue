<script setup lang="ts">
import { site } from '@/content'
</script>

<template>
  <RouterLink to="/" class="group inline-flex items-baseline gap-3" :aria-label="`${site.brand.name}, home`">
    <span class="font-display text-[1.6rem] leading-none tracking-tight text-paper sm:text-[1.85rem]">{{ site.brand.name }}</span>
    <span class="hidden h-px w-6 translate-y-[-5px] bg-gold transition-all duration-700 group-hover:w-10 sm:block" aria-hidden="true" />
  </RouterLink>
</template>
