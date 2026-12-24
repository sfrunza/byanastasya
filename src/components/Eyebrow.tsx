import { cn } from 'cn'

export function Eyebrow({
  text,
  className,
  whiteText,
}: {
  text: string
  className?: string
  whiteText?: boolean
}) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      <p
        className={cn(
          'shrink-0 text-sm font-medium tracking-[0.32em] uppercase',
          whiteText ? 'text-white/80' : 'text-foreground/80',
        )}
      >
        {text}
      </p>
      <span
        className={cn(
          'h-px w-full max-w-30 bg-foreground/25 md:max-w-38',
          whiteText ? 'bg-white/25' : 'bg-foreground/25',
        )}
      />
    </div>
  )
}
