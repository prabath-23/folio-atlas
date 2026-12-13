<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import PageHeader from '@/components/PageHeader.vue'
import ProfileGrid from '@/components/ProfileGrid.vue'
import { categories, categoryName, profiles, site } from '@/content'
import { useMeta } from '@/composables/useMeta'

const props = defineProps<{ category?: string }>()
const route = useRoute()
const router = useRouter()

const cat = computed(() => categories.find((c) => c.slug === props.category))
const q = computed({
  get: () => String(route.query.q ?? ''),
  set: (v) => router.replace({ query: { ...route.query, q: v || undefined } })
})
const city = computed({
  get: () => String(route.query.city ?? ''),
  set: (v) => router.replace({ query: { ...route.query, city: v || undefined } })
})
const cities = [...new Set(profiles.map((p) => p.location))].sort()
const results = computed(() => {
  const term = q.value.toLowerCase().trim()
  return profiles.filter((p) =>
    (!props.category || p.category === props.category) &&
    (!city.value || p.location === city.value) &&
    (!term || [p.displayName, p.location, p.summary, categoryName(p.category), ...p.skills, ...p.languages].join(' ').toLowerCase().includes(term)))
})

useMeta(() => cat.value
  ? { title: cat.value.name, description: cat.value.description, path: `/categories/${cat.value.slug}` }
  : { title: site.directoryPage.title, description: site.directoryPage.description, path: '/profiles' })
</script>

<template>
  <PageHeader :title="cat ? cat.name : site.directoryPage.title" :intro="cat ? cat.description : site.directoryPage.intro"
    :crumbs="cat ? [{ label: 'Categories', to: '/categories' }, { label: cat.name }] : [{ label: 'Profiles' }]">
    <form role="search" class="mt-6 grid gap-3 sm:grid-cols-[1fr_auto] md:max-w-2xl" @submit.prevent>
      <div class="flex items-center gap-2 rounded-full border border-line bg-white px-4">
        <Search :size="18" class="text-muted" aria-hidden="true" />
        <label for="q" class="sr-only">Search profiles</label>
        <input id="q" v-model.lazy="q" type="search" placeholder="Name, skill or language" class="w-full bg-transparent py-2.5 outline-none placeholder:text-muted" @input="q = ($event.target as HTMLInputElement).value" />
      </div>
      <label for="city" class="sr-only">Filter by city</label>
      <select id="city" v-model="city" class="rounded-full border border-line bg-white px-4 py-2.5 text-sm">
        <option value="">All cities</option>
        <option v-for="c in cities" :key="c" :value="c">{{ c }}</option>
      </select>
    </form>
    <ul class="mt-5 flex flex-wrap gap-2" aria-label="Categories">
      <li><RouterLink :to="{ path: '/profiles', query: route.query }" class="filter" :class="!category && 'filter-on'">All</RouterLink></li>
      <li v-for="c in categories" :key="c.slug"><RouterLink :to="{ path: `/categories/${c.slug}`, query: route.query }" class="filter" :class="category === c.slug && 'filter-on'">{{ c.name }}</RouterLink></li>
    </ul>
  </PageHeader>

  <section class="section !pt-8" aria-label="Results">
    <div class="container-site">
      <p class="mb-5 text-sm text-muted" aria-live="polite">{{ results.length }} {{ results.length === 1 ? 'profile' : 'profiles' }}</p>
      <ProfileGrid v-if="results.length" :profiles="results" heading-level="h2" />
      <div v-else class="rounded-card border border-dashed border-line p-10 text-center">
        <p class="font-semibold text-ink">No profiles match these filters.</p>
        <RouterLink :to="category ? `/categories/${category}` : '/profiles'" class="btn-outline mt-4">Clear filters</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.filter { display: inline-block; border-radius: 9999px; border: 1px solid var(--color-line); background: #fff; padding: .375rem .875rem; font-size: .8125rem; font-weight: 500; color: var(--color-body); }
.filter:hover { border-color: var(--color-primary); color: var(--color-primary); }
.filter-on, .filter-on:hover { background: var(--color-primary); border-color: var(--color-primary); color: #fff; }
</style>
