import type { Site } from '@/payload-types'

import { defaultSite } from '@/lib/defaultSite'

const defaultServices = [
  { title: 'UGC Videos', icon: 'video' as const },
  { title: 'Product Photography', icon: 'camera' as const },
  { title: 'Unboxing', icon: 'package' as const },
  { title: 'Testimonials', icon: 'message' as const },
  { title: 'Voiceovers', icon: 'mic' as const },
  { title: 'Paid Ad Creatives', icon: 'sparkles' as const },
]

const defaultTestimonials = [
  {
    quote: 'Nastya’s content felt authentic from day one and outperformed our polished studio ads.',
    authorName: 'Brand Partner',
    authorInitial: 'B',
    rating: 5,
  },
]

export type ServiceItem = {
  title: string
  icon: 'video' | 'camera' | 'package' | 'message' | 'mic' | 'sparkles'
}

export type TestimonialItem = {
  quote: string
  authorName?: string | null
  authorInitial?: string | null
  rating?: number | null
}

export type SiteContent = Site & {
  heroEyebrow?: string | null
  headerCtaLabel?: string | null
  headerCtaHref?: string | null
  portfolioHeading?: string | null
  portfolioLinkLabel?: string | null
  portfolioLinkHref?: string | null
  aboutGreeting?: string | null
  aboutSignoff?: string | null
  servicesHeading?: string | null
  services?: ServiceItem[] | null
  testimonialsHeading?: string | null
  testimonials?: TestimonialItem[] | null
  contactBackground?: Site['aboutPhoto']
}

export function withSiteDefaults(site: Site): SiteContent {
  const content = { ...defaultSite, ...site } as SiteContent

  if (!content.services?.length) {
    content.services = defaultServices
  } else {
    content.services = content.services.map((service) => ({
      ...service,
      icon: (service.icon || 'video') as ServiceItem['icon'],
    }))
  }

  if (!content.testimonials?.length) {
    content.testimonials = defaultTestimonials
  }

  content.heroEyebrow = content.heroEyebrow || 'UGC CREATOR'
  content.headerCtaLabel = content.headerCtaLabel || "Let's Collaborate"
  content.headerCtaHref = content.headerCtaHref || '#contact'
  content.portfolioHeading = content.portfolioHeading || 'A glimpse of my work'
  content.portfolioLinkLabel = content.portfolioLinkLabel || 'View more videos'
  content.portfolioLinkHref = content.portfolioLinkHref || '#work'
  content.aboutGreeting = content.aboutGreeting || "Hi, I'm Nastya!"
  content.aboutSignoff = content.aboutSignoff || "Let's make something amazing together ♡"
  content.servicesHeading = content.servicesHeading || 'What I create for brands'
  content.testimonialsHeading = content.testimonialsHeading || 'Kind words from brands'
  content.contactHeading = content.contactHeading || 'Get in touch'
  content.ctaLabel = content.ctaLabel || "Let's Work Together →"
  content.ctaHref = content.ctaHref || '#work'
  content.siteName = content.siteName || 'NASTYA.TMN'

  return content
}