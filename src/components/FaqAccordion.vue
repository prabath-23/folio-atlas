<script setup lang="ts">
import { ref, useId } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import type { FaqItem } from '@/types/content'
defineProps<{ items: FaqItem[] }>()
const open = ref<number | null>(0)
const uid = useId()
const buttons = ref<HTMLButtonElement[]>([])
function onKey(e: KeyboardEvent, i: number) {
  const n = buttons.value.length
  const map: Record<string, number> = { ArrowDown: (i + 1) % n, ArrowUp: (i - 1 + n) % n, Home: 0, End: n - 1 }
  if (e.key in map) { e.preventDefault(); buttons.value[map[e.key]]?.focus() }
}
</script>

<template>
  <div class="divide-y divide-line overflow-hidden rounded-card border border-line bg-white">
    <div v-for="(item, i) in items" :key="item.question">
      <h3>
        <button :ref="(el) => { if (el) buttons[i] = el as HTMLButtonElement }" :id="`${uid}-q${i}`" type="button"
          class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-ink hover:bg-surface sm:px-6"
          :aria-expanded="open === i" :aria-controls="`${uid}-a${i}`" @click="open = open === i ? null : i" @keydown="onKey($event, i)">
          {{ item.question }}
          <ChevronDown :size="20" class="shrink-0 text-muted transition-transform" :class="open === i && 'rotate-180 text-primary'" aria-hidden="true" />
        </button>
      </h3>
      <div :id="`${uid}-a${i}`" role="region" :aria-labelledby="`${uid}-q${i}`" v-show="open === i">
        <p class="px-5 pb-5 text-body sm:px-6">{{ item.answer }}</p>
      </div>
    </div>
  </div>
</template>
