<script setup lang="ts">
import { ref, useId } from 'vue'
import { Plus } from 'lucide-vue-next'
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
  <div class="border-b border-line">
    <div v-for="(item, i) in items" :key="item.question" class="border-t border-line">
      <h3>
        <button
          :ref="(el) => { if (el) buttons[i] = el as HTMLButtonElement }"
          :id="`${uid}-q${i}`" type="button"
          class="group flex w-full items-center justify-between gap-6 py-7 text-left font-display text-[1.5rem] leading-snug sm:text-[1.85rem]"
          :aria-expanded="open === i" :aria-controls="`${uid}-a${i}`"
          @click="open = open === i ? null : i" @keydown="onKey($event, i)">
          <span class="transition-colors group-hover:text-gold">{{ item.question }}</span>
          <Plus :size="20" :stroke-width="1" class="shrink-0 text-gold transition-transform duration-500" :class="open === i && 'rotate-45'" aria-hidden="true" />
        </button>
      </h3>
      <div :id="`${uid}-a${i}`" role="region" :aria-labelledby="`${uid}-q${i}`"
        class="grid transition-[grid-template-rows] duration-500 ease-[var(--ease-editorial)]"
        :class="open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'" :inert="open !== i || undefined">
        <div class="overflow-hidden">
          <p class="max-w-2xl pb-8 text-mute">{{ item.answer }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
