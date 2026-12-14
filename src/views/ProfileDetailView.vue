<script setup lang="ts">
import { ref } from 'vue'
import { ArrowLeft, ArrowRight, Expand, MapPin } from 'lucide-vue-next'
import { profiles, asset } from '@/content'
import home from '@/data/home.json'
import { useMeta } from '@/composables/useMeta'
import SaveProfile from '@/components/SaveProfile.vue'
import ImageLightbox from '@/components/ImageLightbox.vue'

const props = defineProps<{slug:string}>()
const index = profiles.findIndex(x => x.slug === props.slug)
const person = profiles[index]
const previous = profiles[(index+profiles.length-1)%profiles.length]
const next = profiles[(index+1)%profiles.length]
const current = ref(0)
const active = ref<number|null>(null)
useMeta({title:person.displayName,description:home.details,image:person.cover.src,path:'/profiles/'+person.slug})
</script>
<template>
  <section class="inner-page container-site">
    <div class="row-heading">
      <RouterLink to="/profiles"><ArrowLeft :size="17" />{{ home.back }}</RouterLink>
      <div class="profile-nav">
        <RouterLink :to="'/profiles/'+previous.slug"><ArrowLeft :size="17" />{{ home.previous }}</RouterLink>
        <RouterLink :to="'/profiles/'+next.slug">{{ home.next }}<ArrowRight :size="17" /></RouterLink>
      </div>
    </div>
    <div class="detail">
      <button class="main-shot" :aria-label="home.expand" @click="active=current">
        <img :src="asset(person.gallery[current].src)" :alt="person.gallery[current].alt" />
        <Expand :size="20" />
      </button>
      <div>
        <p class="edition">{{ home.groups[person.collection] }} {{ String(index+1).padStart(2,'0') }}</p>
        <div class="detail-title"><h1>{{ person.displayName }}</h1><SaveProfile :profile="person" /></div>
        <p class="flex gap-2 items-center"><MapPin :size="16" />{{ person.location }} · {{ person.age }} {{ home.years }}<span v-if="person.nationality"> · {{ person.nationality }}</span></p>
        <h2>{{ person.gallery.length }} {{ home.photos }}</h2>
        <div class="filmstrip">
          <button v-for="(photo,i) in person.gallery" :key="photo.src" :aria-pressed="current===i" @click="current=i">
            <img :src="asset(photo.src)" :alt="photo.alt" loading="lazy" />
          </button>
        </div>
        <p class="mt-6 text-sm text-zinc-400">{{ home.details }}</p>
      </div>
    </div>
    <ImageLightbox v-model="active" :images="person.gallery" :label="person.displayName" />
  </section>
</template>
