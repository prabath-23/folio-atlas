<script setup lang="ts">
import HeroSection from '@/components/HeroSection.vue'
import SectionHeader from '@/components/SectionHeader.vue'
import CategoryCard from '@/components/CategoryCard.vue'
import ProfileGrid from '@/components/ProfileGrid.vue'
import InfoBlocks from '@/components/InfoBlocks.vue'
import ImageTextSection from '@/components/ImageTextSection.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import FaqAccordion from '@/components/FaqAccordion.vue'
import { categories, faq, profiles, site } from '@/content'
import { useMeta } from '@/composables/useMeta'

useMeta({ path: '/' })
const featured = profiles.filter((p) => p.featured).slice(0, 8)
</script>

<template>
  <HeroSection />

  <section class="section" aria-labelledby="cat-title">
    <div class="container-site">
      <SectionHeader id="cat-title" :title="site.categoriesSection.title" :intro="site.categoriesSection.intro" :action="{ label: 'All categories', to: '/categories' }" />
      <ul class="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-6">
        <li v-for="c in categories" :key="c.slug"><CategoryCard :category="c" /></li>
      </ul>
    </div>
  </section>

  <section class="section bg-surface" aria-labelledby="feat-title">
    <div class="container-site">
      <SectionHeader id="feat-title" :title="site.featuredSection.title" :intro="site.featuredSection.intro" :action="{ label: 'View all profiles', to: '/profiles' }" />
      <ProfileGrid :profiles="featured" />
    </div>
  </section>

  <section class="section" aria-label="About the directory">
    <div class="container-site"><ImageTextSection :content="site.aboutSplit" /></div>
  </section>

  <section class="section bg-night" aria-labelledby="how-title">
    <div class="container-site">
      <SectionHeader id="how-title" light :title="site.infoBlocks.title" :intro="site.infoBlocks.intro" />
      <InfoBlocks :items="site.infoBlocks.items" />
    </div>
  </section>

  <section class="section" aria-labelledby="gal-title">
    <div class="container-site">
      <SectionHeader id="gal-title" :title="site.gallery.title" :intro="site.gallery.intro" />
      <ImageGallery :images="site.gallery.images" label="Gallery viewer" />
    </div>
  </section>

  <section class="section bg-surface" aria-label="Privacy and consent">
    <div class="container-site"><ImageTextSection :content="site.standardsSplit" reverse /></div>
  </section>

  <section class="section" aria-labelledby="faq-title">
    <div class="container-site grid gap-8 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <h2 id="faq-title" class="h2">{{ site.faqSection.title }}</h2>
        <p class="mt-2 text-muted">{{ site.faqSection.intro }}</p>
        <a :href="`mailto:${site.contact.email}`" class="btn-outline mt-6">Contact the directory team</a>
      </div>
      <div class="lg:col-span-8"><FaqAccordion :items="faq" /></div>
    </div>
  </section>
</template>
