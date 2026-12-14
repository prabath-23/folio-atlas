<script setup lang="ts">
import HeroSection from '@/components/HeroSection.vue'
import DirectoryGallery from '@/components/DirectoryGallery.vue'
import { useMeta } from '@/composables/useMeta'
import '@/styles/home.css'
useMeta({ path: '/' })
</script>

<template>
  <HeroSection />
  <DirectoryGallery />
</template>
