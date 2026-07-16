'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { BrandLockup } from '@/components/brand'

const NAV = [
  { label: 'О студии', href: '#about' },
  { label: 'Тренеры', href: '#instructors' },
  { label: 'Расписание', href: '#schedule' },
  { label: 'Записаться', href: '#join' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-gold/15 bg-ink/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <a href="#top" aria-label="Scout Pilates Academy home" className="flex items-center">
          <BrandLockup className="h-9 w-auto sm:h-10" />
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group relative text-xs font-medium uppercase tracking-[0.24em] text-ink-foreground/80 transition-colors hover:text-gold"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href="/login"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-gold/50 bg-transparent px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-ink-foreground transition-all duration-300 hover:border-gold hover:bg-gold/10 hover:-translate-y-0.5"
          >
            Sign In
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-ink-foreground transition-colors hover:border-gold hover:text-gold lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          'overflow-hidden border-gold/15 bg-ink/95 backdrop-blur-md transition-[max-height,opacity] duration-500 lg:hidden',
          open ? 'max-h-96 border-b opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm uppercase tracking-[0.22em] text-ink-foreground/85 transition-colors hover:bg-gold/10 hover:text-gold"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="px-3 pb-2 pt-3">
            <a
              href="/login"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2.5 rounded-full border border-gold/50 bg-transparent px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-ink-foreground transition-all duration-300 hover:border-gold hover:bg-gold/10"
            >
              Sign In
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
