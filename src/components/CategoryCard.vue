<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { asset } from '@/content'
import type { Category } from '@/types/content'
defineProps<{ category:Category }>()
</script>
<template>
  <RouterLink class="portrait-card occasion" :to="'/categories/'+category.slug">
    <div class="portrait-frame">
      <img :src="asset(category.image.src)" :alt="category.image.alt" :style="{objectPosition:category.image.position}" loading="lazy"/>
    </div>
    <h2>{{ category.name }}<ArrowUpRight :size="18"/></h2>
    <p>{{ category.description }}</p>
  </RouterLink>
</template>
