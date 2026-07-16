import Image from 'next/image'
import { Camera, Send, MessageCircle } from 'lucide-react'

const NAV = [
  { label: 'О студии', href: '#about' },
  { label: 'Тренеры', href: '#instructors' },
  { label: 'Расписание', href: '#schedule' },
  { label: 'Записаться', href: '#join' },
]

const SOCIALS = [
  { label: 'Instagram', href: '#', icon: Camera },
  { label: 'Telegram', href: '#', icon: Send },
  { label: 'VK', href: '#', icon: MessageCircle },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-gold/15 bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex items-start">
            <Image
              src="/logo.png"
              alt="Scout Pilates Academy"
              width={350}
              height={350}
              className="h-auto w-48 select-none object-contain sm:w-56"
            />
          </div>

          <nav aria-label="Footer">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              Навигация
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ink-foreground/70 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              Контакты
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ink-foreground/70">
              <li>
                <a href="tel:+79991234567" className="transition-colors hover:text-gold">
                  +7 (999) 123-45-67
                </a>
              </li>
              <li>
                <a href="mailto:info@scoutpilates.ru" className="transition-colors hover:text-gold">
                  info@scoutpilates.ru
                </a>
              </li>
              <li>Wall Maria, District 13</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              Следуй за нами
            </h3>
            <ul className="mt-5 flex gap-3">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 text-ink-foreground/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-gold/10 pt-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-ink-foreground/40">
            © 2026 Scout Pilates Academy · For humanity
          </p>
        </div>
      </div>
    </footer>
  )
}
