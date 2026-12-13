<script setup lang="ts">
import { computed } from 'vue'
import { Briefcase, ChevronLeft, ChevronRight, Languages, MapPin } from 'lucide-vue-next'
import SmartImage from '@/components/SmartImage.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import ProfileGrid from '@/components/ProfileGrid.vue'
import SectionHeader from '@/components/SectionHeader.vue'
import { categoryName, profiles } from '@/content'
import { useMeta } from '@/composables/useMeta'

const props = defineProps<{ slug: string }>()
const idx = computed(() => profiles.findIndex((p) => p.slug === props.slug))
const p = computed(() => profiles[idx.value]!)
const prev = computed(() => profiles[(idx.value - 1 + profiles.length) % profiles.length])
const next = computed(() => profiles[(idx.value + 1) % profiles.length])
const related = computed(() => {
  const others = profiles.filter((x) => x.slug !== p.value.slug)
  return [...others.filter((x) => x.category === p.value.category), ...others.filter((x) => x.category !== p.value.category)].slice(0, 4)
})
useMeta(() => ({ title: p.value.displayName, description: p.value.summary, image: p.value.cover.src, type: 'profile', path: `/profiles/${p.value.slug}` }))
</script>

<template>
  <div class="border-b border-line bg-surface">
    <div class="container-site py-8 lg:py-12">
      <nav aria-label="Breadcrumb" class="mb-6 text-sm text-muted">
        <ol class="flex flex-wrap items-center gap-1.5">
          <li><RouterLink to="/" class="hover:text-primary">Home</RouterLink></li><li aria-hidden="true">/</li>
          <li><RouterLink :to="`/categories/${p.category}`" class="hover:text-primary">{{ categoryName(p.category) }}</RouterLink></li><li aria-hidden="true">/</li>
          <li aria-current="page" class="text-ink">{{ p.displayName }}</li>
        </ol>
      </nav>
      <div class="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <SmartImage :image="p.cover" ratio="4 / 5" eager rounded sizes="(min-width: 768px) 40vw, 100vw" />
        <div>
          <p class="eyebrow">{{ categoryName(p.category) }}</p>
          <h1 class="h1 mt-2">{{ p.displayName }}</h1>
          <p class="mt-4 text-lg text-ink">{{ p.summary }}</p>
          <dl class="mt-6 grid gap-3 sm:grid-cols-3">
            <div class="fact"><MapPin :size="18" aria-hidden="true" /><div><dt>Based in</dt><dd>{{ p.location }}</dd></div></div>
            <div class="fact"><Briefcase :size="18" aria-hidden="true" /><div><dt>Experience</dt><dd>{{ p.yearsExperience }} years</dd></div></div>
            <div class="fact"><Languages :size="18" aria-hidden="true" /><div><dt>Languages</dt><dd>{{ p.languages.join(', ') }}</dd></div></div>
          </dl>
          <h2 class="mt-8 text-lg font-bold">Biography</h2>
          <p v-for="(b, i) in p.biography" :key="i" class="mt-2">{{ b }}</p>
          <h2 class="mt-8 text-lg font-bold">Skills</h2>
          <ul class="mt-3 flex flex-wrap gap-2"><li v-for="s in p.skills" :key="s" class="chip !bg-primary-soft !text-primary-dark !px-3 !py-1 !text-sm">{{ s }}</li></ul>
          <h2 class="mt-8 text-lg font-bold">Professional experience</h2>
          <ul class="mt-3 divide-y divide-line rounded-card border border-line bg-white">
            <li v-for="e in p.experience" :key="e.title" class="flex gap-4 px-4 py-3 text-sm"><span class="w-12 shrink-0 font-semibold text-primary">{{ e.year }}</span><span>{{ e.title }}</span></li>
          </ul>
        </div>
      </div>
    </div>
  </div>

  <section class="section" aria-labelledby="pg-title">
    <div class="container-site">
      <SectionHeader id="pg-title" title="Portfolio" :intro="`${p.gallery.length} images`" />
      <ImageGallery layout="grid" :images="p.gallery" :label="`${p.displayName} portfolio viewer`" />
      <nav aria-label="More profiles" class="mt-10 grid gap-3 sm:grid-cols-2">
        <RouterLink :to="`/profiles/${prev.slug}`" rel="prev" class="card flex items-center gap-3 p-4"><ChevronLeft :size="20" class="text-primary" aria-hidden="true" /><span><span class="block text-xs text-muted">Previous profile</span><span class="font-semibold text-ink">{{ prev.displayName }}</span></span></RouterLink>
        <RouterLink :to="`/profiles/${next.slug}`" rel="next" class="card flex items-center justify-end gap-3 p-4 text-right"><span><span class="block text-xs text-muted">Next profile</span><span class="font-semibold text-ink">{{ next.displayName }}</span></span><ChevronRight :size="20" class="text-primary" aria-hidden="true" /></RouterLink>
      </nav>
    </div>
  </section>

  <section v-if="related.length" class="section bg-surface" aria-labelledby="rel-title">
    <div class="container-site">
      <SectionHeader id="rel-title" title="Similar profiles" :action="{ label: 'See category', to: `/categories/${p.category}` }" />
      <ProfileGrid :profiles="related" />
    </div>
  </section>
</template>

<style scoped>
.fact { display: flex; gap: .75rem; align-items: flex-start; border: 1px solid var(--color-line); background: #fff; border-radius: var(--radius-card); padding: .875rem; color: var(--color-primary); }
.fact dt { font-size: .75rem; color: var(--color-muted); }
.fact dd { font-size: .875rem; font-weight: 600; color: var(--color-ink); }
</style>
