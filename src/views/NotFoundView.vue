<script setup lang="ts">
import { useMeta } from '@/composables/useMeta'
useMeta({ title: 'Page not found' })
</script>

<template>
  <section class="container-editorial flex min-h-[70vh] flex-col justify-center pt-32">
    <p class="eyebrow">Error 404</p>
    <h1 class="display-xl mt-6 max-w-[12ch]">This page is not on the board.</h1>
    <RouterLink to="/" class="btn-line mt-12 self-start">Return home</RouterLink>
  </section>
</template>
