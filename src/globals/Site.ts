import type { GlobalConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import { revalidateHomeGlobal } from '@/hooks/revalidateHome'

const socialPlatforms = [
  { label: 'Instagram', value: 'instagram' },
  { label: 'TikTok', value: 'tiktok' },
  { label: 'YouTube', value: 'youtube' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'X (Twitter)', value: 'x' },
  { label: 'Email', value: 'email' },
  { label: 'Other', value: 'other' },
] as const

export const Site: GlobalConfig = {
  slug: 'site',
  label: 'Site',
  admin: {
    group: 'Content',
  },
  access: {
    read: anyone,
    update: authenticated,
  },
  hooks: {
    afterChange: [revalidateHomeGlobal],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            {
              name: 'siteName',
              type: 'text',
              required: true,
            },
            {
              name: 'tagline',
              type: 'text',
            },
            {
              name: 'headerCtaLabel',
              type: 'text',
              defaultValue: "Let's Collaborate",
            },
            {
              name: 'headerCtaHref',
              type: 'text',
              defaultValue: '#contact',
            },
          ],
        },
        {
          label: 'Hero',
          fields: [
            {
              name: 'heroEyebrow',
              type: 'text',
              defaultValue: 'UGC CREATOR',
            },
            {
              name: 'headline',
              type: 'text',
              required: true,
            },
            {
              name: 'subheadline',
              type: 'textarea',
            },
            {
              name: 'media',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Intro photo or video for the hero section.',
              },
            },
            {
              name: 'ctaLabel',
              type: 'text',
              defaultValue: 'View my work',
            },
            {
              name: 'ctaHref',
              type: 'text',
              defaultValue: '#work',
            },
          ],
        },
        {
          label: 'Portfolio',
          fields: [
            {
              name: 'portfolioHeading',
              type: 'text',
              defaultValue: 'A glimpse of my work',
            },
            {
              name: 'portfolioLinkLabel',
              type: 'text',
              defaultValue: 'View more videos',
            },
            {
              name: 'portfolioLinkHref',
              type: 'text',
              defaultValue: '#work',
            },
          ],
        },
        {
          label: 'About',
          fields: [
            {
              name: 'aboutGreeting',
              type: 'text',
              defaultValue: "Hi, I'm Nastya!",
            },
            {
              name: 'aboutHeading',
              type: 'text',
              defaultValue: 'About',
            },
            {
              name: 'aboutBody',
              type: 'textarea',
            },
            {
              name: 'aboutPhoto',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'aboutSignoff',
              type: 'text',
              defaultValue: "Let's make something amazing together ♡",
            },
          ],
        },
        {
          label: 'Services',
          fields: [
            {
              name: 'servicesHeading',
              type: 'text',
              defaultValue: 'What I create for brands',
            },
            {
              name: 'services',
              type: 'array',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'icon',
                  type: 'select',
                  options: [
                    { label: 'UGC videos', value: 'video' },
                    { label: 'Product photography', value: 'camera' },
                    { label: 'Unboxing', value: 'package' },
                    { label: 'Testimonials', value: 'message' },
                    { label: 'Voiceovers', value: 'mic' },
                    { label: 'Paid ad creatives', value: 'sparkles' },
                  ],
                  defaultValue: 'video',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'Reviews',
          fields: [
            {
              name: 'testimonialsHeading',
              type: 'text',
              defaultValue: 'Kind words from brands',
            },
            {
              name: 'testimonials',
              type: 'array',
              fields: [
                {
                  name: 'quote',
                  type: 'textarea',
                  required: true,
                },
                {
                  name: 'authorName',
                  type: 'text',
                },
                {
                  name: 'authorInitial',
                  type: 'text',
                },
                {
                  name: 'rating',
                  type: 'number',
                  min: 1,
                  max: 5,
                  defaultValue: 5,
                },
              ],
            },
          ],
        },
        {
          label: 'Brands',
          fields: [
            {
              name: 'brandsHeading',
              type: 'text',
              defaultValue: 'Brands I have worked with',
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            {
              name: 'contactHeading',
              type: 'text',
              defaultValue: 'Get in touch',
            },
            {
              name: 'contactBackground',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Background image for the contact section.',
              },
            },
            {
              name: 'email',
              type: 'email',
            },
            {
              name: 'socials',
              type: 'array',
              fields: [
                {
                  name: 'platform',
                  type: 'select',
                  options: [...socialPlatforms],
                  required: true,
                },
                {
                  name: 'url',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'label',
                  type: 'text',
                  admin: {
                    description: 'Optional custom label (defaults to platform name).',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'metaTitle',
              type: 'text',
            },
            {
              name: 'metaDescription',
              type: 'textarea',
            },
            {
              name: 'ogImage',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
      ],
    },
  ],
}