export interface NavLink {
  label: string
  href: string
  children?: NavLink[]
}

export interface Service {
  slug: string
  title: string
  icon: string
  desc: string
  img: string
  pageDescription: string
  benefits: string[]
  applications: string[]
}

export interface Job {
  title: string
  location: string
  type: string
  summary: string
  platform: string
  url: string
}

export interface TimelineItem {
  year: string
  title: string
  desc: string
}

export interface Differential {
  icon: string
  title: string
  desc: string
}
