<script setup lang="ts">
import PageHeader from '@/components/PageHeader.vue'
import CategoryCard from '@/components/CategoryCard.vue'
import { categories, site } from '@/content'
import { useMeta } from '@/composables/useMeta'
useMeta({ title: site.categoriesPage.title, description: site.categoriesPage.description })
</script>

<template>
  <PageHeader :title="site.categoriesPage.title" :intro="site.categoriesPage.intro" :crumbs="[{ label: 'Categories' }]" />
  <section class="section">
    <ul class="container-site grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-6">
      <li v-for="c in categories" :key="c.slug"><CategoryCard :category="c" /></li>
    </ul>
  </section>
</template>
