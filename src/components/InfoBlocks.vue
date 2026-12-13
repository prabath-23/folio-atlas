<script setup lang="ts">
import { Image, Shield, Trash2, UserCheck, Info } from 'lucide-vue-next'
const icons = { 'user-check': UserCheck, image: Image, shield: Shield, trash: Trash2 } as const
defineProps<{ items: { icon: string; title: string; text: string }[] }>()
</script>

<template>
  <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
    <li v-for="item in items" :key="item.title" class="rounded-card border border-white/10 bg-night-soft p-5 sm:p-6">
      <span class="grid h-11 w-11 place-items-center rounded-lg bg-accent/15 text-accent">
        <component :is="icons[item.icon as keyof typeof icons] ?? Info" :size="22" aria-hidden="true" />
      </span>
      <h3 class="mt-4 text-lg font-bold !text-white">{{ item.title }}</h3>
      <p class="mt-2 text-sm leading-6 text-gray-300">{{ item.text }}</p>
    </li>
  </ul>
</template>
