<script setup lang="ts">
import { ref } from 'vue'
import SmartImage from './SmartImage.vue'
import ImageLightbox from './ImageLightbox.vue'
import type { ImageAsset } from '@/types/content'
withDefaults(defineProps<{ images: ImageAsset[]; label: string; columns?: 3 | 4; layout?: 'masonry' | 'grid' }>(), { columns: 4, layout: 'masonry' })
const active = ref<number | null>(null)
</script>

<template>
  <div>
    <ul :class="layout === 'grid' ? 'grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4' : ['columns-2 gap-3 sm:gap-4', columns === 4 ? 'md:columns-3 lg:columns-4' : 'md:columns-3']">
      <li v-for="(img, i) in images" :key="img.src" :class="layout === 'masonry' && 'mb-3 break-inside-avoid sm:mb-4'">
        <button type="button" class="group block w-full overflow-hidden rounded-card" :aria-label="`Open image ${i + 1} of ${images.length}: ${img.alt}`" @click="active = i">
          <SmartImage :image="img" zoom :ratio="layout === 'grid' ? '4 / 5' : undefined" sizes="(min-width: 1024px) 25vw, 50vw" />
        </button>
      </li>
    </ul>
    <ImageLightbox v-model="active" :images="images" :label="label" />
  </div>
</template>
