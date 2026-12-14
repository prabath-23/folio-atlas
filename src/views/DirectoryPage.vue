<script setup lang="ts">
import { ArrowUpRight, Plus } from 'lucide-vue-next'
import { useRoute } from 'vue-router'
import { asset, faq, profiles } from '@/content'
import home from '@/data/home.json'
import guides from '@/data/guides.json'
import booking from '@/data/booking.json'
import { useMeta } from '@/composables/useMeta'
import BookingEnquiry from '@/components/BookingEnquiry.vue'
import EditorialBand from '@/components/EditorialBand.vue'

const route = useRoute()
const tagged = new Set(profiles.map(p=>p.location))
const chapter = guides[Number(route.params.id)-1]
const title = route.name === 'areas' ? home.areasTitle
  : route.name === 'faq' ? home.faq
  : route.name === 'booking' ? booking.title
  : chapter?.title ?? home.guide
useMeta({ title, path:route.path })
</script>
<template>
  <BookingEnquiry v-if="route.name==='booking'" :areas="home.areaList" />
  <div v-else-if="chapter" class="chapter">
    <RouterLink class="container-site block pt-8 text-primary" to="/guide">← {{ home.guide }}</RouterLink>
    <EditorialBand :chapter="chapter" />
  </div>
  <section v-else class="inner-page container-site">
    <template v-if="route.name==='areas'">
      <h1>{{ title }}</h1>
      <p>{{ home.areasIntro }}</p>
      <div class="cities">
        <RouterLink v-for="area in home.areaList" :key="area" :to="tagged.has(area) ? {path:'/profiles',query:{city:area}} : {path:'/booking',query:{area}}">
          {{ area }} <ArrowUpRight :size="18"/>
        </RouterLink>
      </div>
    </template>
    <div v-else-if="route.name==='faq'" class="faq-layout">
      <div>
        <h1>{{ title }}</h1>
        <img :src="asset(home.faqImage.src)" :alt="home.faqImage.alt" />
      </div>
      <div class="questions">
        <details v-for="item in faq" :key="item.question">
          <summary>{{ item.question }} <Plus :size="20" /></summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </div>
    <template v-else>
      <h1>{{ title }}</h1>
      <p>{{ home.guideIntro }}</p>
      <div class="guide-list">
        <RouterLink v-for="(item,i) in guides" :key="item.title" :to="'/guide/'+(i+1)">
          <img :src="asset(item.preview.src)" :alt="item.preview.alt" loading="lazy" />
          <h2>{{ item.title }}</h2>
          <ArrowUpRight :size="20" />
        </RouterLink>
      </div>
    </template>
  </section>
</template>
