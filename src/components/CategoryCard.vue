<script setup lang="ts">
import SmartImage from './SmartImage.vue'
import { profilesIn } from '@/content'
import type { Category } from '@/types/content'
const props = defineProps<{ category: Category }>()
const count = profilesIn(props.category.slug).length
</script>

<template>
  <RouterLink :to="`/categories/${category.slug}`" class="card group flex h-full flex-col">
    <SmartImage :image="category.image" ratio="4 / 3" zoom sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
    <div class="flex flex-1 flex-col gap-1 p-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3 sm:p-4">
      <div>
        <h3 class="text-base font-bold sm:text-lg group-hover:text-primary">{{ category.name }}</h3>
        <p class="mt-1 hidden text-sm text-muted sm:block">{{ category.description }}</p>
      </div>
      <span class="chip shrink-0 self-start">{{ count }} {{ count === 1 ? 'profile' : 'profiles' }}</span>
    </div>
  </RouterLink>
</template>
