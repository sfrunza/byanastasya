'use client'

import { Star } from 'lucide-react'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Card, CardContent } from '@/components/ui/card'
import type { TestimonialItem } from '@/lib/siteContent'

type ReviewsCarouselProps = {
  testimonials: TestimonialItem[]
}

export function ReviewsCarousel({ testimonials }: ReviewsCarouselProps) {
  return (
    <Carousel className="mx-auto w-full max-w-3xl" opts={{ align: 'start', loop: true }}>
      <CarouselContent>
        {testimonials.map((item, index) => (
          <CarouselItem key={`${item.authorName}-${index}`}>
            <Card className="border-none bg-card/90 py-8 shadow-none ring-1 ring-foreground/10">
              <CardContent className="space-y-6 px-8 text-center">
                <p className="font-serif text-2xl leading-snug text-foreground md:text-3xl">
                  “{item.quote}”
                </p>
                <div className="flex items-center justify-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-background text-sm font-medium ring-1 ring-foreground/10">
                    {item.authorInitial || item.authorName?.charAt(0) || 'B'}
                  </span>
                  <div className="text-left">
                    {item.authorName ? (
                      <p className="text-sm font-medium">{item.authorName}</p>
                    ) : null}
                    <div className="flex gap-0.5 text-foreground">
                      {Array.from({ length: item.rating ?? 5 }).map((_, starIndex) => (
                        <Star className="size-4 fill-current" key={starIndex} />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="border-foreground/10 bg-background/80" />
      <CarouselNext className="border-foreground/10 bg-background/80" />
    </Carousel>
  )
}