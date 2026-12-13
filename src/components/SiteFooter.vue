<script setup lang="ts">
import BrandMark from './BrandMark.vue'
import { navigation, site } from '@/content'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="mt-32 border-t border-line pt-16 pb-10 lg:mt-48">
    <div class="container-editorial">
      <div class="grid gap-12 md:grid-cols-12">
        <div class="md:col-span-5">
          <BrandMark />
          <p class="mt-6 max-w-sm text-sm text-mute">{{ site.footer.statement }}</p>
          <a :href="`mailto:${site.contact.email}`" class="link-underline mt-6 inline-block text-sm text-paper">{{ site.contact.email }}</a>
        </div>
        <nav aria-label="Footer" class="md:col-span-3 md:col-start-7">
          <h2 class="eyebrow mb-5 !font-sans">Navigate</h2>
          <ul class="space-y-3 text-sm">
            <li v-for="item in navigation.primary" :key="item.to"><RouterLink :to="item.to" class="link-underline text-paper/85 hover:text-paper">{{ item.label }}</RouterLink></li>
          </ul>
        </nav>
        <nav aria-label="Legal" class="md:col-span-3">
          <h2 class="eyebrow mb-5 !font-sans">Policies</h2>
          <ul class="space-y-3 text-sm">
            <li v-for="item in navigation.legal" :key="item.to"><RouterLink :to="item.to" class="link-underline text-paper/85 hover:text-paper">{{ item.label }}</RouterLink></li>
          </ul>
        </nav>
      </div>
      <div class="mt-20 flex flex-col gap-3 border-t border-line pt-6 text-xs text-mute sm:flex-row sm:justify-between">
        <p>© {{ year }} {{ site.footer.copyright }}</p>
        <p>{{ site.brand.location }}</p>
      </div>
    </div>
  </footer>
</template>
