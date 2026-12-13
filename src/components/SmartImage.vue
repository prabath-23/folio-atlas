<script setup lang="ts">
import { computed, ref } from 'vue'
import { asset, resolveSrcset } from '@/content'
import type { ImageAsset } from '@/types/content'

const props = withDefaults(defineProps<{
  image: ImageAsset
  /** Force an aspect ratio, e.g. "4 / 5". Defaults to the image's own ratio. */
  ratio?: string
  sizes?: string
  eager?: boolean
  zoom?: boolean
}>(), { sizes: '100vw', eager: false, zoom: false })

const loaded = ref(false)
const aspect = computed(() =>
  props.ratio ?? (props.image.width && props.image.height ? `${props.image.width} / ${props.image.height}` : '4 / 5'))
</script>

<template>
  <div class="relative overflow-hidden bg-surface" :style="{ aspectRatio: aspect }">
    <img
      :src="asset(image.src)"
      :srcset="resolveSrcset(image.srcset)"
      :sizes="image.srcset ? sizes : undefined"
      :alt="image.alt"
      :width="image.width"
      :height="image.height"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
      class="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms] ease-[var(--ease-editorial)]"
      :class="[loaded ? 'opacity-100' : 'opacity-0', zoom && 'group-hover:scale-[1.04]']"
      @load="loaded = true"
    />
  </div>
</template>
