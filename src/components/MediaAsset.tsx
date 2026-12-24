import Image from 'next/image'
import { cn } from 'cn'

import type { Media } from '@/payload-types'
import { getMediaUrl, isVideoMedia } from '@/lib/media'

type MediaAssetProps = {
  media: Media
  className?: string
  poster?: Media | null
  imageClassName?: string
  videoClassName?: string
  priority?: boolean
  sizes?: string
  fill?: boolean
}

export function MediaAsset({
  media,
  className,
  poster,
  imageClassName,
  videoClassName,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  fill = false,
}: MediaAssetProps) {
  const url = getMediaUrl(media)

  if (!url) {
    return null
  }

  if (isVideoMedia(media)) {
    const posterUrl = poster ? getMediaUrl(poster) : null

    return (
      <video
        className={cn(
          fill ? 'absolute inset-0 h-full w-full object-cover' : 'h-full w-full object-cover',
          videoClassName ?? className,
        )}
        controls
        playsInline
        preload="metadata"
        poster={posterUrl ?? undefined}
      >
        <source src={url} type={media.mimeType ?? undefined} />
      </video>
    )
  }

  return (
    <Image
      alt={media.alt}
      className={cn(
        fill ? 'object-cover' : 'h-full w-full object-cover',
        imageClassName ?? className,
      )}
      fill={fill}
      height={fill ? undefined : (media.height ?? 800)}
      priority={priority}
      sizes={sizes}
      src={url}
      width={fill ? undefined : (media.width ?? 1200)}
      loading="eager"
    />
  )
}
