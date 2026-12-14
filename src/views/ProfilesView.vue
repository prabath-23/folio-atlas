<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search, ArrowLeft, ArrowRight } from 'lucide-vue-next'
import ProfileGrid from '@/components/ProfileGrid.vue'
import { profiles, site } from '@/content'
import home from '@/data/home.json'
import { useMeta } from '@/composables/useMeta'

import { shortlist } from '@/composables/shortlist'

const route = useRoute()
const router = useRouter()
const saved = route.name === 'saved'
const cities = [...new Set(profiles.map(p => p.location))].sort()
const q = computed(() => String(route.query.q ?? ''))
const city = computed(() => String(route.query.city ?? ''))
const sort = computed(() => Number(route.query.sort) || 0)
function update(key:string,event:Event) {
  const value = (event.target as HTMLInputElement).value
  router.replace({ query: { ...route.query, page:undefined, [key]:value || undefined } })
}
const groups = ['all','listings','gallery'] as const
const group = computed(() => groups.find(key => key === route.query.group) ?? 'all')
const counts = groups.map(key => profiles.filter(p => key === 'all' || p.collection === key).length)
const normalize = (text:string) => text.toLowerCase().replace(/[.\s-]/g,'')
const results = computed(() => {
  const term = normalize(q.value)
  const list = profiles.filter(p => (!saved || shortlist.value.includes(p.slug)) && (!city.value || p.location === city.value) &&
    (group.value === 'all' || p.collection === group.value) &&
    normalize([p.displayName,p.location,p.sourcePath].join(' ')).includes(term))
  if(sort.value===1) list.sort((a,b)=>a.displayName.localeCompare(b.displayName))
  if(sort.value===2) list.sort((a,b)=>b.gallery.length-a.gallery.length)
  return list
})
const size = 8
const expanded = computed(() => route.query.view === 'all')
const pages = computed(() => Math.ceil(results.value.length / size))
const page = computed(() => Math.max(1,Math.min(pages.value,Math.floor(Number(route.query.page))||1)))
const visible = computed(() => expanded.value ? results.value : results.value.slice((page.value-1)*size,page.value*size))
const link = (n:number) => ({query:{...route.query,page:n===1?undefined:n}})
useMeta({ title: saved ? home.saved : site.directoryPage.title, description: site.directoryPage.description, path: route.path })
</script>
<template>
  <section class="container-site inner-page">
    <div class="row-heading">
      <h1 v-if="saved">{{ home.saved }}</h1>
      <h1 v-else>{{ home.galleryLead }} <i>{{ home.galleryAccent }}</i></h1>
      <small aria-live="polite">{{ results.length }} {{ site.hero.metrics[0] }}</small>
    </div>
    <p v-if="saved && shortlist.length" class="saved-note">{{ home.savedNote }}</p>
    <nav v-if="!saved" class="collections" :aria-label="home.gallery">
      <RouterLink v-for="(key,i) in groups" :key="key" :class="{chosen:group===key}"
        :to="{query:{group:i ? key : undefined,view:route.query.view}}">{{ home.groups[key] }} <span>{{ counts[i] }}</span></RouterLink>
      <RouterLink v-if="pages>1" class="view-toggle" :to="{query:{...route.query,page:undefined,view:expanded ? undefined : 'all'}}">{{ expanded ? home.paginate : home.showAll }}</RouterLink>
    </nav>
    <div v-if="!saved || shortlist.length" class="filters" role="search">
      <label><Search :size="19" /><input type="search" :value="q" :aria-label="home.profileSearch" :placeholder="home.profileSearch" @input="update('q',$event)" /></label>
      <select :aria-label="home.any" :value="city" @change="update('city',$event)">
        <option value="">{{ home.any }}</option><option v-for="c in cities" :key="c">{{ c }}</option>
      </select>
      <select :aria-label="home.sort" :value="sort" @change="update('sort',$event)">
        <option v-for="(s,i) in home.sorts" :key="s" :value="i">{{ s }}</option>
      </select>
    </div>
    <ProfileGrid v-if="visible.length" :profiles="visible" heading-level="h2" />
    <div v-else-if="saved && !shortlist.length" class="empty-state">
      <p>{{ home.empty }}</p><RouterLink to="/profiles" class="primary-action">{{ home.browse }} <ArrowRight :size="18"/></RouterLink>
    </div>
    <div v-else class="py-16 text-center">{{ home.noResults }} <RouterLink class="text-primary" :to="route.path">{{ home.reset }}</RouterLink></div>
    <nav v-if="pages>1 && !expanded" class="pager">
      <RouterLink v-if="page>1" :to="link(page-1)" custom v-slot="{ href, navigate }">
        <a :href="href" :aria-label="home.previous" @click="navigate"><ArrowLeft :size="17"/></a>
      </RouterLink>
      <RouterLink v-for="n in pages" :key="n" :to="link(n)" custom v-slot="{ href, navigate }">
        <a :href="href" :class="{ 'current-page': page === n }" :aria-current="page === n ? 'page' : undefined" @click="navigate">{{ n }}</a>
      </RouterLink>
      <RouterLink v-if="page<pages" :to="link(page+1)" custom v-slot="{ href, navigate }">
        <a :href="href" :aria-label="home.next" @click="navigate"><ArrowRight :size="17"/></a>
      </RouterLink>
    </nav>
  </section>
</template>
