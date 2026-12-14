<script setup lang="ts">
import { navigation, site } from '@/content'
import BrandLogo from './BrandLogo.vue'
</script>
<template>
  <footer class="site-foot">
    <div class="container-site">
      <BrandLogo />
      <nav><RouterLink v-for="link in navigation.legal" :key="link.to" :to="link.to">{{ link.label }}</RouterLink></nav>
      <p>© {{ new Date().getFullYear() }} {{ site.footer.copyright }}</p>
    </div>
  </footer>
</template>
