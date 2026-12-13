<script setup lang="ts">
withDefaults(defineProps<{ eyebrow?: string; title: string; intro?: string; as?: 'h1' | 'h2'; align?: 'left' | 'split' }>(), { as: 'h2', align: 'split' })
</script>

<template>
  <header class="grid gap-6 border-t border-line pt-8 md:grid-cols-12 md:gap-10" v-reveal>
    <p v-if="eyebrow" class="eyebrow md:col-span-3">{{ eyebrow }}</p>
    <div :class="eyebrow ? 'md:col-span-9' : 'md:col-span-12'" class="grid gap-6 lg:grid-cols-9 lg:items-end">
      <component :is="as" class="display-lg lg:col-span-5">{{ title }}</component>
      <p v-if="intro" class="lede max-w-md lg:col-span-4 lg:justify-self-end">{{ intro }}</p>
    </div>
  </header>
</template>
