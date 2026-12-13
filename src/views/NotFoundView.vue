<script setup lang="ts">
import { useMeta } from '@/composables/useMeta'
useMeta({ title: 'Page not found' })
</script>

<template>
  <section class="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
    <p class="eyebrow">404</p>
    <h1 class="h1 mt-2">Page not found</h1>
    <p class="mt-3 text-muted">The page you’re looking for doesn’t exist or has been removed.</p>
    <div class="mt-6 flex gap-3"><RouterLink to="/" class="btn-primary">Go home</RouterLink><RouterLink to="/profiles" class="btn-outline">Browse profiles</RouterLink></div>
  </section>
</template>
