export interface StorySection {
  heading: string
  body: string
}

export interface Metric {
  value: string
  label: string
}

export interface CaseStudy {
  slug: string
  title: string
  industry: string
  service: string
  challenge: string
  approach: string[]
  results: string[]
  metrics: Metric[]
  stack: string[]
  order: number
  published: boolean
  featured: boolean
  coverImage?: string
  story?: StorySection[]
  relatedCaseStudy?: string
  relatedPost?: string
  updatedAt?: string
}

export interface Post {
  id: string
  title: string
  slug: string
  type?: string
  date?: string
  summary?: string
  outline?: string
  target_keyword?: string
  content?: string
  cover_image?: string
  read_time?: number
  category?: string
  tags?: string[]
  featured?: boolean
  meta_title?: string
  meta_description?: string
  og_image?: string
  canonical_url?: string
  author_name?: string
  author_photo?: string
  status?: string
  // translations
  title_ms?: string
  summary_ms?: string
  content_ms?: string
  updatedAt?: string
}

export interface SiteSection {
  key: string
  label: string
  data: Record<string, unknown>
  updatedAt?: string
}

export interface ContactSubmission {
  id: string
  name: string
  email: string
  company?: string
  website?: string
  service?: string
  budget?: string
  preferredContact?: string
  phone?: string
  message: string
  locale?: string
  createdAt: string
  read?: boolean
}
