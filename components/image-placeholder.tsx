import { cn } from '@/lib/utils'
import { ImageIcon } from 'lucide-react'

type ImagePlaceholderProps = {
  label: string
  caption?: string
  className?: string
  /** dark = matte ink surface, light = ivory surface */
  tone?: 'dark' | 'light'
}

export function ImagePlaceholder({
  label,
  caption,
  className,
  tone = 'dark',
}: ImagePlaceholderProps) {
  const isDark = tone === 'dark'

  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        'group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border transition-all duration-500',
        isDark
          ? 'border-gold/25 bg-ink text-ink-foreground'
          : 'border-border bg-muted text-foreground',
        className,
      )}
    >
      {/* Subtle vignette + grain */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 bg-grain opacity-60 transition-opacity duration-500 group-hover:opacity-90',
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 opacity-70',
          isDark
            ? 'bg-[radial-gradient(120%_120%_at_50%_0%,rgba(193,154,74,0.14),transparent_55%)]'
            : 'bg-[radial-gradient(120%_120%_at_50%_0%,rgba(62,67,48,0.10),transparent_55%)]',
        )}
      />
      {/* Corner ticks for a blueprint / dossier feel */}
      <span aria-hidden className="absolute left-3 top-3 h-4 w-4 border-l border-t border-gold/40" />
      <span aria-hidden className="absolute right-3 top-3 h-4 w-4 border-r border-t border-gold/40" />
      <span aria-hidden className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-gold/40" />
      <span aria-hidden className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-gold/40" />

      <div className="relative z-10 flex flex-col items-center gap-3 px-6 py-8 text-center">
        <span
          className={cn(
            'flex h-11 w-11 items-center justify-center rounded-full border transition-transform duration-500 group-hover:scale-110',
            isDark ? 'border-gold/40 text-gold' : 'border-bronze/40 text-bronze',
          )}
        >
          <ImageIcon className="h-5 w-5" strokeWidth={1.5} />
        </span>
        <span
          className={cn(
            'font-serif text-lg leading-tight tracking-wide text-balance',
            isDark ? 'text-ink-foreground' : 'text-foreground',
          )}
        >
          {label}
        </span>
        {caption ? (
          <span
            className={cn(
              'max-w-[26ch] text-[11px] uppercase leading-relaxed tracking-[0.2em]',
              isDark ? 'text-ink-foreground/55' : 'text-muted-foreground',
            )}
          >
            {caption}
          </span>
        ) : null}
      </div>
    </div>
  )
}
