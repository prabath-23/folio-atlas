<script setup lang="ts">
import { computed } from 'vue'
import { legal } from '@/content'
import { useMeta } from '@/composables/useMeta'

const props = defineProps<{ page: string }>()
const doc = computed(() => legal[props.page]!)
const updated = computed(() => new Date(doc.value.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }))
useMeta(() => ({ title: doc.value.title, description: doc.value.sections[0]?.body, path: `/legal/${props.page}` }))
</script>

<template>
  <article class="container-editorial pt-36 lg:pt-48">
    <header class="grid gap-6 border-b border-line pb-12 md:grid-cols-12 md:items-end">
      <h1 class="display-lg md:col-span-8">{{ doc.title }}</h1>
      <p class="eyebrow md:col-span-4 md:justify-self-end">Updated <time :datetime="doc.updated">{{ updated }}</time></p>
    </header>
    <div class="mt-14 grid gap-12 md:grid-cols-12">
      <section v-for="s in doc.sections" :key="s.heading" class="md:col-span-8 md:col-start-5">
        <h2 class="font-display text-3xl">{{ s.heading }}</h2>
        <p class="mt-4 text-mute">{{ s.body }}</p>
      </section>
    </div>
  </article>
</template>
