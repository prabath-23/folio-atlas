<script setup lang="ts">
import { ShieldCheck } from 'lucide-vue-next'
import SmartImage from './SmartImage.vue'
import { site } from '@/content'
withDefaults(defineProps<{ headingLevel?: 'h1' | 'h2' }>(), { headingLevel: 'h2' })
const about = site.about
</script>

<template>
  <section aria-labelledby="about-title">
    <div class="container-editorial grid gap-12 md:grid-cols-12 lg:gap-16">
      <div class="md:col-span-5" v-reveal>
        <SmartImage :image="about.image" ratio="4 / 5" sizes="(min-width: 768px) 40vw, 100vw" />
      </div>
      <div class="md:col-span-7 md:pt-8 lg:col-span-6 lg:col-start-7">
        <p class="eyebrow" v-reveal>{{ about.eyebrow }}</p>
        <component :is="headingLevel" id="about-title" class="display-md mt-6 text-balance" v-reveal="80">{{ about.title }}</component>
        <div class="mt-8 space-y-5 text-mute" v-reveal="160">
          <p v-for="(p, i) in about.body" :key="i">{{ p }}</p>
        </div>

        <dl class="mt-14 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
          <div v-for="(v, i) in about.values" :key="v.title" v-reveal="i * 100">
            <dt class="font-display text-2xl text-paper"><span class="mr-2 font-sans text-[0.6875rem] tracking-[0.2em] text-gold">0{{ i + 1 }}</span>{{ v.title }}</dt>
            <dd class="mt-3 text-sm text-mute">{{ v.text }}</dd>
          </div>
        </dl>

        <div class="mt-14 border border-line bg-surface p-7 sm:p-10" v-reveal>
          <h3 class="flex items-center gap-3 font-display text-2xl">
            <ShieldCheck :size="20" :stroke-width="1.25" class="text-gold" aria-hidden="true" />
            {{ about.commitments.title }}
          </h3>
          <ul class="mt-6 space-y-4 text-sm text-mute">
            <li v-for="c in about.commitments.items" :key="c" class="flex gap-4">
              <span class="mt-[0.7em] h-px w-4 shrink-0 bg-gold" aria-hidden="true" />{{ c }}
            </li>
          </ul>
          <RouterLink to="/legal/content-removal" class="link-underline mt-7 inline-block text-[0.6875rem] uppercase tracking-[0.24em] text-paper">Read the content removal policy</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
