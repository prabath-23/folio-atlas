<script setup lang="ts">
import { computed } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import { legal, navigation, site } from '@/content'
import { useMeta } from '@/composables/useMeta'

const props = defineProps<{ page: string }>()
const doc = computed(() => legal[props.page]!)
const updated = computed(() => new Date(doc.value.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }))
useMeta(() => ({ title: doc.value.title, description: doc.value.sections[0]?.body, path: `/legal/${props.page}` }))
</script>

<template>
  <PageHeader :title="doc.title" :crumbs="[{ label: doc.title }]">
    <p class="mt-2 text-sm text-muted">Last updated <time :datetime="doc.updated">{{ updated }}</time></p>
  </PageHeader>
  <div class="section">
    <div class="container-site grid gap-10 lg:grid-cols-12">
      <nav aria-label="Policies" class="lg:col-span-3">
        <ul class="space-y-1 lg:sticky lg:top-24">
          <li v-for="l in navigation.legal" :key="l.to"><RouterLink :to="l.to" class="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-surface [&.router-link-active]:bg-primary-soft [&.router-link-active]:text-primary-dark">{{ l.label }}</RouterLink></li>
        </ul>
      </nav>
      <article class="max-w-3xl lg:col-span-8">
        <section v-for="s in doc.sections" :key="s.heading" class="mb-8">
          <h2 class="text-xl font-bold">{{ s.heading }}</h2>
          <p class="mt-2">{{ s.body }}</p>
        </section>
        <a :href="`mailto:${site.contact.email}`" class="text-primary">{{ site.contact.email }}</a>
      </article>
    </div>
  </div>
</template>
