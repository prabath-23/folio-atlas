<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { MessageCircle } from 'lucide-vue-next'
import { asset, site } from '@/content'
import copy from '@/data/booking.json'

const props = defineProps<{ areas: string[] }>()
const { query } = useRoute()
const occasion = ref(copy.topics[0])
const area = ref(props.areas.find(a=>a===query.area) ?? props.areas[0])
const duration = ref(copy.durations[1])
const date = ref('')
const today = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date())
const minimum = ref(today())
function enquire() {
  minimum.value = today()
  if (date.value < minimum.value) return
  const text = copy.message.replace('{occasion}', occasion.value).replace('{area}', area.value)
    .replace('{date}', date.value).replace('{duration}', duration.value)
  const url = new URL('https://wa.me/' + site.contact.whatsapp)
  url.searchParams.set('text', text)
  window.open(url.toString(), '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section id="booking" class="inner-page container-site booking-layout">
    <div class="booking-photo"><img :src="asset(copy.image.src)" :alt="copy.image.alt" /></div>
    <div>
    <h1>{{ copy.title }}</h1>
    <p class="intro">{{ copy.intro }}</p>
    <dl class="prices">
      <div v-for="[label,amount] in copy.rates" :key="label"><dt>{{ label }}</dt><dd>{{ amount }}</dd></div>
    </dl>
    <p class="text-sm my-5 text-zinc-400">{{ copy.note }}</p>
    <form class="enquiry" @submit.prevent="enquire">
      <div>
        <label>{{ copy.occasion }}<select v-model="occasion" required><option v-for="topic in copy.topics" :key="topic">{{ topic }}</option></select></label>
        <label>{{ copy.area }}<select v-model="area" required><option v-for="a in areas" :key="a">{{ a }}</option></select></label>
        <label>{{ copy.date }}<input v-model="date" type="date" required :min="minimum" @focus="minimum = today()" /></label>
        <label>{{ copy.duration }}<select v-model="duration" required><option v-for="d in copy.durations" :key="d">{{ d }}</option></select></label>
      </div>
      <aside>
        <h2>{{ copy.price }}</h2>
        <p>{{ copy.terms }}</p>
        <button class="primary-action" type="submit"><MessageCircle :size="18" />{{ copy.action }}</button>
        <small>{{ copy.privacy }}</small>
      </aside>
    </form>
    </div>
  </section>
</template>

<style scoped>
.prices div { display:flex; justify-content:space-between; border-bottom:1px solid var(--edge); gap:8px; padding:10px 0; font-size:clamp(13px,2vw,16px) }
.prices dd { color:var(--rose); font-variant-numeric:tabular-nums }
.booking-layout { display:grid; grid-template-columns:.8fr 1fr; gap:6%; align-items:center }
.booking-photo { height:100%; position:relative; overflow:hidden; border-radius:var(--radius) }
.booking-photo img { position:absolute; width:100%; height:100%; object-fit:cover; object-position:29% 50% }
.intro { margin:20px 0 32px; color:var(--muted) }
.enquiry div { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:20px }
label { font-size:14px; font-weight:500; min-width:0 }
select,input { display:block; color-scheme:dark; background:var(--color-surface); color:white; width:100%; min-width:0; height:50px; padding:0 12px; border-radius:10px; border:1px solid var(--edge); font-size:16px; font-weight:400; margin-top:8px }
aside { display:grid; gap:12px; justify-items:start; margin-top:32px; padding-top:26px; border-top:1px solid var(--edge) }
aside h2 { font:600 30px/1 var(--serif) }
aside p,aside small { color:var(--muted) }
button { margin-top:8px }
@media(max-width:930px){ .booking-layout { grid-template-columns:1fr; gap:24px } .booking-photo { height:clamp(160px,36vw,280px) } .booking-photo img { object-position: 50% 25% } }
@media(max-width:550px){ .enquiry div { grid-template-columns:1fr; gap:14px } button { width:100% } }
</style>
