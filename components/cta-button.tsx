import { cn } from '@/lib/utils'

type CtaButtonProps = React.ComponentPropsWithoutRef<'a'> & {
  variant?: 'gold' | 'olive' | 'outline'
}

const base =
  'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background'

const variants = {
  gold: 'bg-gold text-ink shadow-[0_10px_30px_-12px_rgba(23,20,13,0.6)] hover:brightness-110 hover:-translate-y-0.5',
  olive:
    'bg-olive text-olive-foreground shadow-[0_10px_30px_-12px_rgba(23,20,13,0.6)] hover:-translate-y-0.5',
  outline:
    'border border-gold/50 bg-transparent text-ink-foreground hover:border-gold hover:bg-gold/10 hover:-translate-y-0.5',
}

export function CtaButton({
  variant = 'gold',
  className,
  children,
  ...props
}: CtaButtonProps) {
  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      {/* Gold sheen sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </a>
  )
}
