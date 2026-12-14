import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'
import site from './src/data/site.json' with { type: 'json' }

const { seo } = site
const escapeHtml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [vue(), tailwindcss(), {
    name: 'directory-metadata',
    transformIndexHtml(html) {
      return html.replaceAll('__TITLE__', escapeHtml(seo.defaultTitle))
        .replaceAll('__DESCRIPTION__', escapeHtml(seo.description))
        .replaceAll('__IMAGE__', escapeHtml(seo.siteUrl.replace(/\/$/, '') + seo.ogImage))
    }
  }],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { target: 'es2020', cssCodeSplit: true }
})
