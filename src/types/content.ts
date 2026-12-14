export interface ImageAsset {
  src: string
  alt: string
  position?: string
  width?: number
  height?: number
  /** Optional responsive sources, e.g. "/images/a-800.jpg 800w, /images/a-1600.jpg 1600w" */
  srcset?: string
}
export interface NavItem { label: string; to: string }
export interface ExperienceItem { title: string; year: string }
export interface Category { slug: string; name: string; description: string; image: ImageAsset; detail: string; portrait: ImageAsset }
export interface Profile {
  slug: string
  displayName: string
  age: number
  nationality?: string
  collection: 'listings' | 'gallery'
  sourcePath?: string
  location: string
  cover: ImageAsset
  gallery: ImageAsset[]
}
export interface FaqItem { question: string; answer: string }
export interface LegalSection { heading: string; body: string }
export interface LegalPage { title: string; updated: string; sections: LegalSection[] }
export interface SplitContent { eyebrow: string; title: string; body: string[]; points: string[]; image: ImageAsset; cta: NavItem }
