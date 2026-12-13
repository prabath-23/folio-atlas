<script setup lang="ts">
withDefaults(defineProps<{ title: string; intro?: string; id?: string; action?: { label: string; to: string }; light?: boolean }>(), { light: false })
</script>

<template>
  <div class="mb-8 flex flex-col gap-4 lg:mb-10 sm:flex-row sm:items-end sm:justify-between">
    <div class="max-w-2xl">
      <h2 :id="id" class="h2" :class="light && '!text-white'">{{ title }}</h2>
      <p v-if="intro" class="mt-2 text-base" :class="light ? 'text-gray-300' : 'text-muted'">{{ intro }}</p>
    </div>
    <RouterLink v-if="action" :to="action.to" class="shrink-0 text-sm font-semibold text-primary hover:underline">{{ action.label }} →</RouterLink>
  </div>
</template>
