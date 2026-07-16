'use client'

import { useState } from 'react'
import { User, Phone, Check, Send, MessageCircle } from 'lucide-react'
import { SectionLabel } from '@/components/section-label'
import { BrandEmblem } from '@/components/brand'

export function JoinSection() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [contactMethod, setContactMethod] = useState<'phone' | 'telegram'>('phone')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim() || !phone.trim()) return
    setSubmitted(true)
  }

  return (
    <section id="join" className="relative overflow-hidden bg-ink text-ink-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_80%_at_20%_0%,rgba(193,154,74,0.14),transparent_55%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grain opacity-40" />

      {/* Emblem watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 top-1/2 hidden -translate-y-1/2 opacity-[0.12] lg:block"
      >
        <BrandEmblem className="h-[26rem] w-auto" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-28">
        <div className="flex flex-col justify-center">
          <SectionLabel tone="gold">Записаться</SectionLabel>
          <h2 className="mt-6 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold uppercase leading-[1.0] tracking-tight text-balance">
            Join the Scout <span className="text-gold">Regiment</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-foreground/70">
            Оставьте заявку и начните свой путь к силе, дисциплине и свободе. Наш командир свяжется с
            вами для первой тренировки.
          </p>
        </div>

        <div className="flex items-center">
          {submitted ? (
            <div className="flex w-full flex-col items-center gap-4 rounded-2xl border border-gold/30 bg-ink/60 px-8 py-14 text-center backdrop-blur">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold">
                <Check className="h-6 w-6" />
              </span>
              <h3 className="font-serif text-3xl text-gold">Заявка принята</h3>
              <p className="max-w-sm text-sm leading-relaxed text-ink-foreground/70">
                Добро пожаловать в разведкорпус, {name.trim().split(' ')[0]}. Мы свяжемся с вами в
                ближайшее время.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="w-full rounded-2xl border border-gold/20 bg-ink/50 p-6 backdrop-blur sm:p-8"
            >
              <div className="space-y-4">
                <label className="block">
                  <span className="sr-only">Ваше имя</span>
                  <div className="flex items-center gap-3 rounded-xl border border-gold/20 bg-background/5 px-4 transition-colors focus-within:border-gold">
                    <User className="h-4 w-4 shrink-0 text-gold" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ваше имя"
                      className="w-full bg-transparent py-3.5 text-sm text-ink-foreground placeholder:text-ink-foreground/40 focus:outline-none"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="sr-only">Ваш телефон</span>
                  <div className="flex items-center gap-3 rounded-xl border border-gold/20 bg-background/5 px-4 transition-colors focus-within:border-gold">
                    <Phone className="h-4 w-4 shrink-0 text-gold" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ваш телефон"
                      className="w-full bg-transparent py-3.5 text-sm text-ink-foreground placeholder:text-ink-foreground/40 focus:outline-none"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="sr-only">Связаться через</span>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setContactMethod('phone')}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                        contactMethod === 'phone'
                          ? 'border-gold bg-gold/15 text-gold'
                          : 'border-gold/20 bg-background/5 text-ink-foreground/60 hover:border-gold/40'
                      }`}
                    >
                      <Phone className="h-4 w-4" />
                      Телефон
                    </button>
                    <button
                      type="button"
                      onClick={() => setContactMethod('telegram')}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                        contactMethod === 'telegram'
                          ? 'border-gold bg-gold/15 text-gold'
                          : 'border-gold/20 bg-background/5 text-ink-foreground/60 hover:border-gold/40'
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      Telegram
                    </button>
                  </div>
                </label>
              </div>

              <button
                type="submit"
                className="group mt-6 flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-ink transition-all duration-300 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                Отправить заявку
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>

            </form>
          )}
        </div>
      </div>
    </section>
  )
}
