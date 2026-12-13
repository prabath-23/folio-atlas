<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import HeroSection from '@/components/HeroSection.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import ProfileGrid from '@/components/ProfileGrid.vue'
import AboutSection from '@/components/AboutSection.vue'
import MasonryGallery from '@/components/MasonryGallery.vue'
import FaqAccordion from '@/components/FaqAccordion.vue'
import { faq, profiles, site } from '@/content'
import { useMeta } from '@/composables/useMeta'

useMeta({ path: '/' })
const featured = profiles.filter((p) => p.featured).slice(0, 6)
</script>

<template>
  <HeroSection />

  <section class="container-editorial mt-32 lg:mt-48" aria-label="Featured portfolios">
    <SectionHeading :eyebrow="site.featured.eyebrow" :title="site.featured.title" :intro="site.featured.intro" />
    <div class="mt-16 lg:mt-20"><ProfileGrid :profiles="featured" /></div>
    <div class="mt-16 flex justify-center lg:mt-12">
      <RouterLink to="/portfolio" class="btn-line group">View the full roster <ArrowRight :size="16" :stroke-width="1.25" aria-hidden="true" class="transition-transform duration-500 group-hover:translate-x-1" /></RouterLink>
    </div>
  </section>

  <div class="mt-32 lg:mt-48"><AboutSection /></div>

  <section class="container-editorial mt-32 lg:mt-48" aria-label="Photography gallery">
    <SectionHeading :eyebrow="site.gallery.eyebrow" :title="site.gallery.title" :intro="site.gallery.intro" />
    <div class="mt-16"><MasonryGallery :images="site.gallery.images" label="Photography gallery viewer" /></div>
  </section>

  <section class="container-editorial mt-32 lg:mt-48" aria-labelledby="faq-title">
    <div class="grid gap-10 md:grid-cols-12">
      <div class="md:col-span-4">
        <p class="eyebrow" v-reveal>{{ site.faqSection.eyebrow }}</p>
        <h2 id="faq-title" class="display-lg mt-6" v-reveal="80">{{ site.faqSection.title }}</h2>
      </div>
      <div class="md:col-span-8" v-reveal="120"><FaqAccordion :items="faq" /></div>
    </div>
  </section>
</template>
