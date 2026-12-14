<script setup lang="ts">
import { asset } from '@/content'
import type { ImageAsset } from '@/types/content'
interface Chapter {
  title: string
  action?: {label: string; to: string}
  intro: string
  wide?: ImageAsset
  stack?: boolean
  steps?: boolean
  portrait?: boolean
  notes?: { title: string; text: string }[]
  stories?: { title: string; tall?: boolean; image: ImageAsset; paragraphs: string[]; points?: string[] }[]
}
defineProps<{ chapter: Chapter }>()
</script>

<template>
  <section class="band container-site" :class="{ portrait: chapter.portrait }">
    <h1>{{ chapter.title }}</h1>
    <p class="intro">{{ chapter.intro }}</p>
    <img v-if="chapter.wide" class="wide" :src="asset(chapter.wide.src)" :alt="chapter.wide.alt" :style="{ objectPosition: chapter.wide.position }" loading="lazy" />
    <div v-if="chapter.notes" class="notes" :class="{ stack: chapter.stack, steps: chapter.steps }">
      <article v-for="(note,i) in chapter.notes" :key="note.title">
        <b v-if="chapter.steps">{{ i+1 }}</b>
        <h3>{{ note.title }}</h3>
        <p>{{ note.text }}</p>
      </article>
    </div>
    <article v-for="story in chapter.stories" :key="story.title" class="story" :class="{ tall: story.tall }">
      <img :src="asset(story.image.src)" :alt="story.image.alt" :style="{ objectPosition: story.image.position }" loading="lazy" />
      <div>
        <h3>{{ story.title }}</h3>
        <p v-for="para in story.paragraphs" :key="para">{{ para }}</p>
        <ul v-if="story.points"><li v-for="point in story.points" :key="point">{{ point }}</li></ul>
      </div>
    </article>
    <RouterLink v-if="chapter.action" class="primary-action mx-auto mt-6 w-fit" :to="chapter.action.to">{{ chapter.action.label }}</RouterLink>
  </section>
</template>
