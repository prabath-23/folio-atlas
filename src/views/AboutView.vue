<script setup lang="ts">
import AboutSection from '@/components/AboutSection.vue'
import FaqAccordion from '@/components/FaqAccordion.vue'
import { faq, site } from '@/content'
import { useMeta } from '@/composables/useMeta'
useMeta({ title: 'About', description: site.aboutPage.description })
</script>

<template>
  <div class="pt-32 lg:pt-44"><AboutSection heading-level="h1" /></div>
  <section class="container-editorial mt-32 lg:mt-48" aria-labelledby="faq-title">
    <div class="grid gap-10 md:grid-cols-12">
      <div class="md:col-span-4">
        <p class="eyebrow">{{ site.faqSection.eyebrow }}</p>
        <h2 id="faq-title" class="display-lg mt-6">{{ site.faqSection.title }}</h2>
        <p class="mt-8 max-w-xs text-sm text-mute">{{ site.contact.note }}</p>
        <a :href="`mailto:${site.contact.email}`" class="link-underline mt-4 inline-block text-sm">{{ site.contact.email }}</a>
      </div>
      <div class="md:col-span-8"><FaqAccordion :items="faq" /></div>
    </div>
  </section>
</template>
