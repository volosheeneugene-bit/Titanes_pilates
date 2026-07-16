import { ArrowRight } from 'lucide-react'
import { CtaButton } from '@/components/cta-button'

const STATS = [
  { value: '104', label: 'Recruits trained' },
  { value: '12', label: 'Elite instructors' },
  { value: '5.0', label: 'Discipline rating' },
]

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-ink text-ink-foreground"
      style={{
        backgroundImage: 'url(/hero-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink/65" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grain opacity-40" />

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 lg:px-12 lg:pb-24 lg:pt-40">
        <div className="mr-auto flex max-w-2xl flex-col items-start text-left">
          <div className="mb-8 flex items-center gap-3">
            <span aria-hidden className="h-px w-10 bg-gold" />
            <span className="text-xs font-medium uppercase tracking-[0.34em] text-gold">
              Scout Regiment · Reformer Division
            </span>
          </div>

          <h1 className="font-serif text-[clamp(3rem,9vw,6.5rem)] font-semibold uppercase leading-[0.92] tracking-tight text-balance">
            Train like
            <br />
            <span className="text-gold">the Scouts</span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-relaxed text-ink-foreground/70">
            Elite reformer training inspired by the discipline, precision and endurance of the
            Scout Regiment. Forged for those who dedicate their hearts to strength.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <CtaButton href="#join" variant="gold">
              Записаться
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </CtaButton>
            <CtaButton href="#about" variant="outline">
              О студии
            </CtaButton>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-gold/15 pt-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="font-serif text-3xl text-gold sm:text-4xl">{stat.value}</dt>
                <dd className="mt-1 text-[11px] uppercase leading-relaxed tracking-[0.18em] text-ink-foreground/55">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
