<script setup lang="ts">
import { categories, navigation, site } from '@/content'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-night text-gray-300">
    <div class="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <p class="text-lg font-extrabold text-white">{{ site.brand.name }}</p>
        <p class="mt-3 max-w-sm text-sm leading-6">{{ site.footer.statement }}</p>
        <a :href="`mailto:${site.contact.email}`" class="mt-4 inline-block text-sm font-semibold text-accent hover:underline">{{ site.contact.email }}</a>
      </div>
      <nav aria-labelledby="f-nav" class="lg:col-span-2 lg:col-start-6">
        <h2 id="f-nav" class="text-sm font-semibold !text-white">Directory</h2>
        <ul class="mt-4 space-y-2.5 text-sm"><li v-for="i in navigation.primary" :key="i.to"><RouterLink :to="i.to" class="hover:text-white">{{ i.label }}</RouterLink></li></ul>
      </nav>
      <nav aria-labelledby="f-cat" class="lg:col-span-3">
        <h2 id="f-cat" class="text-sm font-semibold !text-white">Categories</h2>
        <ul class="mt-4 space-y-2.5 text-sm"><li v-for="c in categories" :key="c.slug"><RouterLink :to="`/categories/${c.slug}`" class="hover:text-white">{{ c.name }}</RouterLink></li></ul>
      </nav>
      <nav aria-labelledby="f-legal" class="lg:col-span-2">
        <h2 id="f-legal" class="text-sm font-semibold !text-white">Policies</h2>
        <ul class="mt-4 space-y-2.5 text-sm"><li v-for="i in navigation.legal" :key="i.to"><RouterLink :to="i.to" class="hover:text-white">{{ i.label }}</RouterLink></li></ul>
      </nav>
    </div>
    <div class="border-t border-white/10">
      <p class="container-site py-5 text-xs text-gray-400">© {{ year }} {{ site.footer.copyright }}</p>
    </div>
  </footer>
</template>
