import { ArrowRight } from 'lucide-react'

import { MediaAsset } from '@/components/MediaAsset'
import { SiteHeader } from '@/components/SiteHeader'
import { Button } from '@/components/ui/button'
import type { Media } from '@/payload-types'
import type { SiteContent } from '@/lib/siteContent'

type HeroSectionProps = {
  content: SiteContent
  heroMedia: Media | null
}

function Headline({ text }: { text: string }) {
  const lines = text.includes('\n') ? text.split('\n') : null

  if (lines) {
    return (
      <h1 className="font-serif text-[clamp(2.85rem,6.2vw,5rem)] leading-[1.02] font-medium tracking-[-0.03em] text-foreground">
        {lines.map((line, index) => (
          <span className="block" key={index}>
            {line}
          </span>
        ))}
      </h1>
    )
  }

  return (
    <h1 className="max-w-lg font-serif text-[clamp(2.85rem,6.2vw,5rem)] leading-[1.02] font-medium tracking-[-0.03em] text-foreground">
      {text}
    </h1>
  )
}

export function HeroSection({ content, heroMedia }: HeroSectionProps) {
  return (
    <section className="relative h-[80vh] w-full overflow-hidden">
      <SiteHeader site={content} />

      <div className="absolute inset-0">
        {heroMedia ? (
          <MediaAsset
            className="object-cover object-[72%_42%] md:object-[78%_38%]"
            fill
            imageClassName="object-cover object-[72%_42%] md:object-[78%_38%]"
            media={heroMedia}
            priority
            sizes="100vw"
            videoClassName="object-cover object-[72%_42%] md:object-[78%_38%]"
          />
        ) : (
          <div className="h-full w-full bg-linear-to-r from-background to-foreground" />
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-r from-background/85 to-transparent"
        />
      </div>

      <div className="absolute inset-0 z-10 mx-auto flex max-w-[120rem] items-center px-5 pb-16 pt-28 md:px-10 md:pt-24 lg:px-16 xl:px-20">
        <div className="w-full max-w-136">
          <div className="mb-7 flex items-center gap-4 md:mb-9">
            <p className="shrink-0 text-sm font-medium tracking-[0.32em] text-foreground/80 uppercase">
              {content.heroEyebrow}
            </p>
            <span className="h-px w-full max-w-30 bg-foreground/25 md:max-w-38" />
          </div>

          <Headline text={content.headline} />

          {content.subheadline ? (
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-foreground/75 md:mt-7 md:text-base">
              {content.subheadline}
            </p>
          ) : null}

          {content.ctaLabel && content.ctaHref ? (
            <div className="mt-9 md:mt-10">
              <Button
                className="h-12 rounded-full px-7 text-sm font-medium"
                nativeButton={false}
                render={<a href={content.ctaHref} />}
              >
                {content.ctaLabel}
                <ArrowRight className="size-4" />
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
