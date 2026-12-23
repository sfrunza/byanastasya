'use client'

import Image from 'next/image'
import { Pause, Play } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'

import type { Media } from '@/payload-types'
import { getMediaUrl, isVideoMedia } from '@/lib/media'

type PortfolioVideoCardProps = {
  asset: Media
  poster?: Media | null
  title: string
}

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-72 rounded-4xl bg-neutral-900 p-1.5 shadow-xl ring-1 ring-black/20">
      <span
        aria-hidden
        className="absolute top-[20%] -left-0.5 h-[7%] w-0.5 rounded-l-sm bg-neutral-700"
      />
      <span
        aria-hidden
        className="absolute top-[29%] -left-0.5 h-[7%] w-0.5 rounded-l-sm bg-neutral-700"
      />
      <span
        aria-hidden
        className="absolute top-[24%] -right-0.5 h-[11%] w-0.5 rounded-r-sm bg-neutral-700"
      />
      <div className="relative aspect-9/19.5 overflow-hidden rounded-[1.625rem] bg-black">
        {children}
        <span
          aria-hidden
          className="pointer-events-none absolute top-2 left-1/2 z-20 h-3.5 w-[30%] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  )
}

function PhoneVideo({ src, poster, title }: { src: string; poster?: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const togglePlayback = () => {
    const video = videoRef.current
    if (!video) return

    if (!video.paused) {
      video.pause()
      return
    }

    // Only one portfolio video should play at a time.
    document.querySelectorAll<HTMLVideoElement>('video[data-portfolio-video]').forEach((other) => {
      if (other !== video) other.pause()
    })

    video.play().catch(() => setIsPlaying(false))
  }

  return (
    <>
      <video
        className="absolute inset-0 size-full object-cover"
        data-portfolio-video
        loop
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        playsInline
        poster={poster}
        preload="metadata"
        ref={videoRef}
        // Without a poster, the time fragment makes browsers show an early frame.
        src={poster ? src : `${src}#t=0.1`}
      />
      <button
        aria-label={`${isPlaying ? 'Pause' : 'Play'} ${title}`}
        className="absolute inset-0 z-10 cursor-pointer rounded-[1.625rem] outline-none focus-visible:ring-3 focus-visible:ring-white/80 focus-visible:ring-inset"
        onClick={togglePlayback}
        type="button"
      >
        {isPlaying ? (
          <span className="absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm">
            <Pause className="size-4 fill-current" />
          </span>
        ) : (
          <span className="absolute inset-0 flex items-center justify-center bg-black/15">
            <span className="flex size-12 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-sm">
              <Play className="ml-0.5 size-5 fill-current" />
            </span>
          </span>
        )}
      </button>
    </>
  )
}

export function PortfolioVideoCard({ asset, poster, title }: PortfolioVideoCardProps) {
  const assetUrl = getMediaUrl(asset)

  if (!assetUrl) return null

  return (
    <PhoneFrame>
      {isVideoMedia(asset) ? (
        <PhoneVideo poster={getMediaUrl(poster) ?? undefined} src={assetUrl} title={title} />
      ) : (
        <Image
          alt={asset.alt || title}
          className="object-cover"
          fill
          sizes="(max-width: 768px) 45vw, 288px"
          src={assetUrl}
        />
      )}
    </PhoneFrame>
  )
}
