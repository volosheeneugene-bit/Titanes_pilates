import { ArrowRight } from 'lucide-react'
import { SectionLabel } from '@/components/section-label'
import { ImagePlaceholder } from '@/components/image-placeholder'

type Instructor = {
  name: string
  role: string
  description: string
}

const INSTRUCTORS: Instructor[] = [
  {
    name: 'Captain Levi',
    role: 'Mobility Specialist',
    description: 'Master of precision, balance and explosive control.',
  },
  {
    name: 'Hange Zoe',
    role: 'Movement Analyst',
    description: 'Expert in biomechanics and adaptive training methods.',
  },
  {
    name: 'Mikasa Ackerman',
    role: 'Strength & Endurance',
    description: 'Elite instructor focused on strength, stability and resilience.',
  },
  {
    name: 'Erwin Smith',
    role: 'Performance Coach',
    description: 'Strategic training for leadership, stamina and focus.',
  },
]

export function InstructorsSection() {
  return (
    <section id="instructors" className="relative bg-secondary text-olive-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grain opacity-30" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel tone="gold">Тренеры</SectionLabel>
            <h2 className="mt-6 font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold uppercase leading-[1.02] tracking-tight text-balance">
              Elite <span className="text-gold">Instructors</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-olive-foreground/70">
            Проверенные командиры, которые ведут каждого рекрута через путь силы, дисциплины и
            свободы движения.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INSTRUCTORS.map((person) => (
            <article
              key={person.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gold/20 bg-ink/40 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:bg-ink/60"
            >
              <ImagePlaceholder
                label={`${person.name} portrait`}
                tone="dark"
                className="aspect-[4/5] w-full rounded-none border-0 border-b border-gold/15"
              />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-2xl leading-tight tracking-wide">{person.name}</h3>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                  {person.role}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-olive-foreground/65">
                  {person.description}
                </p>
                <a
                  href="#join"
                  className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-olive-foreground/80 transition-colors hover:text-gold"
                >
                  Подробнее
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
