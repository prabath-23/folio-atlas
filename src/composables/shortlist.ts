import { ref } from 'vue'
import { profiles } from '@/content'

// Private to this browser tab. Never include the selection in a URL or enquiry.
const key = 'folio:shortlist'
function restore() {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(key) ?? '[]')
    return Array.isArray(saved) ? profiles.map(p => p.slug).filter(slug => saved.includes(slug)) : []
  } catch {
    return []
  }
}
export const shortlist = ref(restore())
export function toggleSaved(slug: string) {
  shortlist.value = shortlist.value.includes(slug)
    ? shortlist.value.filter(id => id !== slug)
    : [...shortlist.value, slug]
  try {
    sessionStorage.setItem(key, JSON.stringify(shortlist.value))
  } catch {
    // In-memory selection still works when storage is disabled.
  }
}
