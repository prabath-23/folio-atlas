<script setup lang="ts">
import { site, asset } from '@/content'
const [first, ...rest] = site.brand.name.split(' ')
</script>
<template>
  <RouterLink to="/" class="wordmark" :aria-label="site.brand.name">
    <img :src="asset('/favicon.svg')" alt="" width="40" height="40" />
    <span>{{ first }} <i>{{ rest.join(' ') }}</i></span>
  </RouterLink>
</template>
