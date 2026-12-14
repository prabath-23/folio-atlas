<script setup lang="ts">
import { useRoute } from 'vue-router'
import home from '@/data/home.json'
import { asset, categories, site } from '@/content'
import CategoryCard from '@/components/CategoryCard.vue'
import { useMeta } from '@/composables/useMeta'
const route = useRoute()
const category = categories.find(c => c.slug === route.params.category)
useMeta({title:category?.name ?? site.categoriesPage.title,description:category?.description ?? site.categoriesPage.description})
</script>
<template>
  <section v-if="category" class="inner-page container-site">
    <RouterLink class="text-primary" to="/categories">← {{ site.categoriesPage.title }}</RouterLink>
    <div class="detail mt-8">
      <img class="w-full rounded-xl max-h-[65vh] object-cover object-top" :src="asset(category.portrait.src)" :alt="category.portrait.alt"/>
      <div>
        <h1>{{ category.name }}</h1>
        <p class="my-6 text-lg">{{ category.description }}</p>
        <p class="mb-8 leading-relaxed text-zinc-300">{{ category.detail }}</p>
        <RouterLink to="/profiles" class="primary-action">{{ home.all }}</RouterLink>
      </div>
    </div>
  </section>
  <section v-else class="inner-page container-site">
    <h1>{{ site.categoriesPage.title }}</h1>
    <p>{{ site.categoriesPage.intro }}</p>
    <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-8">
      <li v-for="category in categories" :key="category.slug"><CategoryCard :category="category" /></li>
    </ul>
  </section>
</template>
