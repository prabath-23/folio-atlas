<script setup lang="ts">
defineProps<{ title: string; intro?: string; crumbs?: { label: string; to?: string }[] }>()
</script>

<template>
  <div class="border-b border-line bg-surface">
    <div class="container-site py-10 lg:py-12">
      <nav v-if="crumbs" aria-label="Breadcrumb" class="mb-3 text-sm text-muted">
        <ol class="flex flex-wrap items-center gap-1.5">
          <li><RouterLink to="/" class="hover:text-primary">Home</RouterLink></li>
          <li v-for="c in crumbs" :key="c.label" class="flex items-center gap-1.5">
            <span aria-hidden="true">/</span>
            <RouterLink v-if="c.to" :to="c.to" class="hover:text-primary">{{ c.label }}</RouterLink>
            <span v-else aria-current="page" class="text-ink">{{ c.label }}</span>
          </li>
        </ol>
      </nav>
      <h1 class="h1">{{ title }}</h1>
      <p v-if="intro" class="mt-2 max-w-2xl text-muted">{{ intro }}</p>
      <slot />
    </div>
  </div>
</template>
