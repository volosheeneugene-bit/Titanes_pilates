import { cn } from '@/lib/utils'

type SectionLabelProps = {
  children: React.ReactNode
  className?: string
  tone?: 'gold' | 'olive'
}

export function SectionLabel({ children, className, tone = 'gold' }: SectionLabelProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <span
        aria-hidden="true"
        className={cn('h-px w-8', tone === 'gold' ? 'bg-gold' : 'bg-olive')}
      />
      <span
        className={cn(
          'text-xs font-medium uppercase tracking-[0.32em]',
          tone === 'gold' ? 'text-bronze' : 'text-olive',
        )}
      >
        {children}
      </span>
    </div>
  )
}
