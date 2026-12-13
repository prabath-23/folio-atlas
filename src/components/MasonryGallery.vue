<script setup lang="ts">
import { ref } from 'vue'
import { Expand } from 'lucide-vue-next'
import SmartImage from './SmartImage.vue'
import ImageLightbox from './ImageLightbox.vue'
import type { ImageAsset } from '@/types/content'

withDefaults(defineProps<{ images: ImageAsset[]; label: string; columns?: 2 | 3 }>(), { columns: 3 })
const active = ref<number | null>(null)
</script>

<template>
  <div>
    <ul class="columns-1 gap-5 min-[480px]:columns-2 lg:gap-8" :class="columns === 3 && 'lg:columns-3'">
      <li v-for="(img, i) in images" :key="img.src" class="mb-5 break-inside-avoid lg:mb-8" v-reveal="(i % 3) * 90">
        <button type="button" class="group relative block w-full text-left" :aria-label="`Open image ${i + 1} of ${images.length}: ${img.alt}`" @click="active = i">
          <SmartImage :image="img" zoom sizes="(min-width: 1024px) 30vw, (min-width: 480px) 50vw, 100vw" />
          <span class="pointer-events-none absolute inset-0 flex items-end justify-end bg-ink/0 p-4 opacity-0 transition-all duration-500 group-hover:bg-ink/25 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
            <Expand :size="18" :stroke-width="1.25" class="text-paper" />
          </span>
        </button>
      </li>
    </ul>
    <ImageLightbox v-model="active" :images="images" :label="label" />
  </div>
</template>
