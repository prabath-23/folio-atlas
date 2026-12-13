import { createApp } from 'vue'
import '@fontsource/inter/300.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/cormorant-garamond/300.css'
import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/300-italic.css'
import './styles/main.css'
import App from './App.vue'
import router from './router'
import { vReveal } from './composables/reveal'

createApp(App).use(router).directive('reveal', vReveal).mount('#app')
