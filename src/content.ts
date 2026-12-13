// Single typed entry point for all editable JSON content.
import site from './data/site.json'
import profilesJson from './data/profiles.json'
import categoriesJson from './data/categories.json'
import faqJson from './data/faq.json'
import navigation from './data/navigation.json'
import legalJson from './data/legal.json'
import type { Category, FaqItem, LegalPage, Profile } from './types/content'

export { site, navigation }
export const profiles = profilesJson as Profile[]
export const categories = categoriesJson as Category[]
export const faq = faqJson as FaqItem[]
export const legal = legalJson as Record<string, LegalPage>

export const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? slug
export const profilesIn = (slug: string) => profiles.filter((p) => p.category === slug)

/** Resolves a /public path against the deployment base (supports sub-folder hosting). */
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path)) return path
  return import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '')
}

export function resolveSrcset(srcset?: string): string | undefined {
  return srcset?.split(',').map((part) => {
    const [url, size] = part.trim().split(/\s+/)
    return `${asset(url)} ${size ?? ''}`.trim()
  }).join(', ')
}
