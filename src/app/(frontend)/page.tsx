import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { getPayload } from 'payload'

import { HeroSection } from '@/components/HeroSection'
import { MediaAsset } from '@/components/MediaAsset'
import { PortfolioVideoCard } from '@/components/PortfolioVideoCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { defaultSite } from '@/lib/defaultSite'
import { getMediaUrl, isMedia } from '@/lib/media'
import { getSocialLabel } from '@/lib/socialLabels'
// import { ServiceIcon } from '@/lib/serviceIcons'
import { withSiteDefaults, type SiteContent } from '@/lib/siteContent'
import type { Brand, Media, Portfolio, Site } from '@/payload-types'
import config from '@/payload.config'
import { Eyebrow } from '@/components/Eyebrow'

// Render on each request so edits in the admin show up without a new deploy.
export const dynamic = 'force-dynamic'

async function getPageData() {
  const payload = await getPayload({ config: await config })

  const [siteResult, portfolioResult, brandsResult] = await Promise.all([
    payload
      .findGlobal({
        slug: 'site',
        depth: 2,
      })
      .catch((): Site | null => null),
    payload.find({
      collection: 'portfolio',
      depth: 2,
      limit: 100,
      sort: '_order',
      where: {
        _status: {
          equals: 'published',
        },
      },
    }),
    payload.find({
      collection: 'brands',
      depth: 2,
      limit: 100,
      sort: '_order',
    }),
  ])

  const site =
    siteResult && siteResult.siteName && siteResult.headline
      ? withSiteDefaults(siteResult as Site)
      : withSiteDefaults(defaultSite)

  return {
    site,
    portfolio: portfolioResult.docs as Portfolio[],
    brands: brandsResult.docs as Brand[],
  }
}

export async function generateMetadata(): Promise<Metadata> {
  try {
    const { site } = await getPageData()
    const ogImage = isMedia(site.ogImage) ? getMediaUrl(site.ogImage) : null

    return {
      title: site.metaTitle || site.siteName,
      description: site.metaDescription || site.tagline || undefined,
      openGraph: ogImage
        ? {
            images: [{ url: ogImage }],
          }
        : undefined,
    }
  } catch {
    return {
      title: 'UGC Creator',
    }
  }
}

function resolveMedia(value: number | Media | null | undefined): Media | null {
  if (value && isMedia(value)) {
    return value
  }
  return null
}

export default async function HomePage() {
  const { site, portfolio, brands } = await getPageData()
  const content = site as SiteContent

  const heroMedia = resolveMedia(content.media)
  const aboutPhoto = resolveMedia(content.aboutPhoto)
  const contactBackground = resolveMedia(content.contactBackground)

  return (
    <>
      <main className="space-y-12 bg-background" id="top">
        <HeroSection content={content} heroMedia={heroMedia} />
        <section className="mx-auto max-w-360 px-4 py-16 md:px-6" id="work">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow text="Portfolio" className="mb-4" />
              <h2 className="font-serif text-4xl md:text-5xl">{content.portfolioHeading}</h2>
            </div>
            <a
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              href={content.portfolioLinkHref || '#work'}
            >
              {content.portfolioLinkLabel}
              <ArrowRight className="size-4" />
            </a>
          </div>

          {portfolio.length === 0 ? (
            <p className="text-muted-foreground">
              Portfolio items will appear here once published in the admin.
            </p>
          ) : (
            <ul className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
              {portfolio.map((item) => {
                const asset = resolveMedia(item.asset)
                const poster = resolveMedia(item.poster)
                if (!asset) return null

                return (
                  <li key={item.id}>
                    <PortfolioVideoCard asset={asset} poster={poster} title={item.title} />
                    <p className="text-sm text-center font-serif mt-2 text-muted-foreground">
                      {item.description}
                    </p>
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        <section className="px-5 md:px-10 lg:px-16 xl:px-20 bg-card" id="about">
          <div className="grid items-center gap-16 md:grid-cols-2">
            {aboutPhoto ? (
              <div className="overflow-hidden">
                <MediaAsset
                  className="h-full w-full object-cover"
                  media={aboutPhoto}
                  sizes="(max-width: 900px) 100vw, 480px"
                />
              </div>
            ) : null}
            <div className="space-y-4 py-5">
              <Eyebrow text="About me" className="mb-4" />
              <h2 className="font-serif text-4xl md:text-5xl">{content.aboutGreeting}</h2>
              {content.aboutBody ? (
                content.aboutBody.split('\n').map((paragraph, index) => (
                  <p className="text-muted-foreground max-w-md" key={index}>
                    {paragraph}
                  </p>
                ))
              ) : (
                <p className="text-muted-foreground">
                  Add your about section in the Site global in admin.
                </p>
              )}
              <p className="font-serif text-2xl text-foreground">{content.aboutSignoff}</p>
            </div>
          </div>
        </section>

        {/* <section className="border-y border-border/60 bg-secondary/40 py-16" id="services">
          <div className="mx-auto max-w-360 px-4 md:px-6">
            <h2 className="mb-10 text-center font-serif text-4xl md:text-5xl">
              {content.servicesHeading}
            </h2>
            <div className="grid gap-6 md:grid-cols-6">
              {(content.services ?? []).map((service, index) => (
                <div
                  className="flex flex-col items-center text-center"
                  key={`${service.title}-${index}`}
                >
                  <div className="mb-4 text-foreground">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <p className="text-sm leading-snug">{service.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {brands.length > 0 ? (
          <section className="mx-auto max-w-360 px-4 py-12 md:px-6" id="brands">
            <h2>
              <Eyebrow text={content.brandsHeading} className="mb-6" />
              {/* {content.brandsHeading} */}
            </h2>
            <ul className="flex flex-wrap items-center gap-6">
              {brands.map((brand) => {
                const logo = resolveMedia(brand.logo)
                if (!logo?.url) return null
                const item = (
                  <Image
                    alt={logo.alt || brand.name}
                    className="h-10 w-auto object-contain"
                    height={40}
                    src={logo.url}
                    width={120}
                  />
                )
                return (
                  <li key={brand.id}>
                    {brand.url ? (
                      <a href={brand.url} rel="noopener noreferrer" target="_blank">
                        {item}
                      </a>
                    ) : (
                      item
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        ) : null}

        <section className="relative overflow-hidden py-20" id="contact">
          {contactBackground?.url ? (
            <Image
              alt=""
              aria-hidden
              className="object-cover"
              fill
              priority={false}
              src={contactBackground.url}
            />
          ) : (
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(135deg,#e8dece,#d9c9b2)]"
            />
          )}
          {/* <div className="absolute inset-0 bg-background/55 backdrop-blur-[2px]" /> */}
          <div className="relative mx-auto grid max-w-360 items-center gap-10 px-4 md:grid-cols-2 md:px-6">
            <div className="space-y-4 text-white">
              <Eyebrow text="Let's collaborate" whiteText />
              <h2 className="max-w-xl font-serif text-5xl leading-tight md:text-6xl">
                {content.contactHeading}
              </h2>
            </div>
            <Card className="border-none bg-background/85 py-6 shadow-xl ring-1 ring-foreground/10 backdrop-blur-sm">
              <CardContent className="space-y-5 px-6">
                {content.email ? (
                  <Button
                    className="h-11 rounded-full px-6"
                    nativeButton={false}
                    render={<a href={`mailto:${content.email}`} />}
                  >
                    {content.email}
                    <ArrowRight />
                  </Button>
                ) : (
                  <p className="text-muted-foreground">
                    Add your email in the Site global in admin.
                  </p>
                )}
                {content.socials && content.socials.length > 0 ? (
                  <ul className="flex flex-wrap gap-3">
                    {content.socials.map((social) => (
                      <li key={social.id ?? `${social.platform}-${social.url}`}>
                        <Button
                          className="rounded-full"
                          nativeButton={false}
                          render={<a href={social.url} rel="noopener noreferrer" target="_blank" />}
                          variant="outline"
                        >
                          {getSocialLabel(social.platform, social.label)}
                        </Button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* <footer className="border-t border-border/60 py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {content.siteName}
      </footer> */}
    </>
  )
}
