import type { Media } from '@/payload-types'

export function isMedia(value: unknown): value is Media {
  return typeof value === 'object' && value !== null && 'mimeType' in value
}

export function isVideoMedia(media: Media): boolean {
  return Boolean(media.mimeType?.startsWith('video/'))
}

export function getMediaUrl(media: Media | null | undefined): string | null {
  if (!media?.url) return null
  return media.url
}