export interface ImageAsset {
  src: string
  alt: string
  width?: number
  height?: number
  /** Optional responsive sources, e.g. "/images/a-800.jpg 800w, /images/a-1600.jpg 1600w" */
  srcset?: string
}

export interface NavItem { label: string; to: string }

export interface ExperienceItem { title: string; year: string }

export interface Profile {
  slug: string
  displayName: string
  discipline: string
  summary: string
  biography: string[]
  cover: ImageAsset
  gallery: ImageAsset[]
  experience: ExperienceItem[]
  languages: string[]
  featured: boolean
}

export interface FaqItem { question: string; answer: string }

export interface LegalSection { heading: string; body: string }
export interface LegalPage { title: string; updated: string; sections: LegalSection[] }
