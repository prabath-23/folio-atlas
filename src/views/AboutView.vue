<script setup lang="ts">
import PageHeader from '@/components/PageHeader.vue'
import ImageTextSection from '@/components/ImageTextSection.vue'
import InfoBlocks from '@/components/InfoBlocks.vue'
import SectionHeader from '@/components/SectionHeader.vue'
import FaqAccordion from '@/components/FaqAccordion.vue'
import { faq, site } from '@/content'
import { useMeta } from '@/composables/useMeta'
useMeta({ title: 'About', description: site.aboutPage.description })
</script>

<template>
  <PageHeader :title="site.aboutPage.title" :intro="site.brand.tagline" :crumbs="[{ label: 'About' }]" />
  <section class="section"><div class="container-site"><ImageTextSection :content="site.aboutSplit" /></div></section>
  <section class="section bg-night" aria-labelledby="how-title">
    <div class="container-site"><SectionHeader id="how-title" light :title="site.infoBlocks.title" :intro="site.infoBlocks.intro" /><InfoBlocks :items="site.infoBlocks.items" /></div>
  </section>
  <section class="section"><div class="container-site"><ImageTextSection :content="site.standardsSplit" reverse /></div></section>
  <section id="faq" class="section bg-surface" aria-labelledby="faq-title">
    <div class="container-site grid gap-8 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <h2 id="faq-title" class="h2">{{ site.faqSection.title }}</h2>
        <p class="mt-2 text-muted">{{ site.contact.note }}</p>
        <a :href="`mailto:${site.contact.email}`" class="mt-4 inline-block font-semibold text-primary hover:underline">{{ site.contact.email }}</a>
      </div>
      <div class="lg:col-span-8"><FaqAccordion :items="faq" /></div>
    </div>
  </section>
</template>
