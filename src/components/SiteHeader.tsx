'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { cn } from 'cn'

import { InstagramIcon, TikTokIcon } from '@/components/social-icons'
import { Button } from '@/components/ui/button'
import type { SiteContent } from '@/lib/siteContent'

type SiteHeaderProps = {
  site: SiteContent
}

const navItems = [
  { href: '#work', label: 'Portfolio' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#reviews', label: 'Reviews' },
]

function SocialLinkIcon({ platform }: { platform: string }) {
  if (platform === 'tiktok') return <TikTokIcon className="size-6" />
  if (platform === 'instagram') return <InstagramIcon className="size-6" />
  return null
}

export function SiteHeader({ site }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const socials = site.socials?.slice(0, 2) ?? []

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16)

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300 text-foreground',
        isScrolled ? 'bg-background' : 'bg-transparent',
      )}
    >
      <div className="flex justify-between items-center px-5 py-5 md:px-10 lg:px-16 xl:px-20">
        <Link
          className="justify-self-start font-sans text-sm font-semibold tracking-[0.22em] text-foreground uppercase md:text-base"
          href="#top"
        >
          {site.siteName}
        </Link>

        <div className="flex items-center justify-self-end gap-3 md:gap-4">
          <nav
            aria-label="Primary"
            className="col-span-2 hidden items-center justify-center gap-8 text-sm md:col-span-1 md:flex"
          >
            {navItems.map((item) => (
              <a
                className={cn(
                  'transition-colors font-semibold',
                  isScrolled
                    ? 'text-muted-foreground hover:text-foreground'
                    : 'text-foreground/90 hover:text-foreground',
                )}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <Button
            className="hidden h-10 rounded-full px-5 text-sm font-medium sm:inline-flex"
            nativeButton={false}
            render={<a href={site.headerCtaHref || '#contact'} />}
          >
            {site.headerCtaLabel}
          </Button>
          <div className="flex items-center gap-2.5">
            {socials.map((social) => (
              <a
                aria-label={social.platform}
                className={cn(
                  'text-foreground/85 transition-colors hover:text-foreground',
                  isScrolled && 'text-muted-foreground hover:text-foreground',
                )}
                href={social.url}
                key={social.id ?? social.url}
                rel="noopener noreferrer"
                target="_blank"
              >
                <SocialLinkIcon platform={social.platform} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
