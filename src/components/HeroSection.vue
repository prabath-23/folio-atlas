<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import { asset, categories, site } from '@/content'

const q = ref('')
const router = useRouter()
const submit = () => router.push({ path: '/profiles', query: q.value.trim() ? { q: q.value.trim() } : {} })
</script>

<template>
  <section class="relative isolate overflow-hidden bg-night" aria-labelledby="hero-title">
    <img :src="asset(site.hero.image.src)" :alt="site.hero.image.alt" fetchpriority="high" class="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]" />
    <div class="absolute inset-0 -z-10 bg-gradient-to-b from-night/85 to-night/60 md:bg-gradient-to-r md:from-night/90 md:via-night/70 md:to-night/20" aria-hidden="true" />
    <div class="container-site py-16 sm:py-20 lg:py-28">
      <div class="max-w-2xl">
        <p class="eyebrow !text-accent">{{ site.hero.eyebrow }}</p>
        <h1 id="hero-title" class="h1 mt-3 !text-white text-balance">{{ site.hero.headline }}</h1>
        <p class="mt-4 max-w-xl text-base text-gray-200 sm:text-lg">{{ site.hero.intro }}</p>
        <form role="search" class="mt-7 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-lg sm:flex-row sm:rounded-full" @submit.prevent="submit">
          <label for="hero-q" class="sr-only">Search profiles</label>
          <div class="flex flex-1 items-center gap-2 px-3">
            <Search :size="18" class="shrink-0 text-muted" aria-hidden="true" />
            <input id="hero-q" v-model="q" type="search" :placeholder="site.hero.searchPlaceholder" class="w-full bg-transparent py-2 text-base text-ink outline-none placeholder:text-muted" />
          </div>
          <button type="submit" class="btn-primary">Search</button>
        </form>
        <ul class="mt-5 flex flex-wrap gap-2" aria-label="Popular categories">
          <li v-for="c in categories" :key="c.slug">
            <RouterLink :to="`/categories/${c.slug}`" class="inline-block rounded-full border border-white/30 px-3 py-1 text-xs font-medium text-white hover:bg-white hover:text-ink">{{ c.name }}</RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
