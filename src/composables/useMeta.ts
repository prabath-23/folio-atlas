import { watchEffect, type MaybeRefOrGetter, toValue } from 'vue'
import { site, asset } from '@/content'

interface MetaInput { title?: string; description?: string; image?: string; path?: string; type?: string }

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

/** Sets page title, description, canonical and Open Graph / Twitter metadata. */
export function useMeta(input: MaybeRefOrGetter<MetaInput>) {
  watchEffect(() => {
    const m = toValue(input)
    const title = m.title ? site.seo.titleTemplate.replace('%s', m.title) : site.seo.defaultTitle
    const description = m.description ?? site.seo.description
    const base = site.seo.siteUrl.replace(/\/$/, '')
    const url = base + (m.path ?? location.pathname)
    const imgPath = asset(m.image ?? site.seo.ogImage)
    const image = /^https?:/.test(imgPath) ? imgPath : base + imgPath

    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', m.type ?? 'website')
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', image)
    setMeta('property', 'og:site_name', site.brand.name)
    setMeta('property', 'og:locale', site.seo.locale)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', image)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  })
}
