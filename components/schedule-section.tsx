import { SectionLabel } from '@/components/section-label'
import { BrandEmblem } from '@/components/brand'

type Slot = { time: string; title: string }
type Day = { day: string; slots: Slot[] }

const SCHEDULE: Day[] = [
  { day: 'Пн', slots: [{ time: '08:00', title: 'Scout Mobility' }, { time: '18:00', title: 'ODM Core' }] },
  { day: 'Вт', slots: [{ time: '08:00', title: 'Female Titan Flexibility' }, { time: '19:00', title: 'Wall Defense Recovery' }] },
  { day: 'Ср', slots: [{ time: '08:00', title: 'War Hammer Precision' }, { time: '18:00', title: 'Titan Strength Flow' }] },
  { day: 'Чт', slots: [{ time: '08:00', title: 'Scout Mobility' }, { time: '19:00', title: 'Core Stability' }] },
  { day: 'Пт', slots: [{ time: '08:00', title: 'ODM Core' }, { time: '18:00', title: 'Titan Strength Flow' }] },
  { day: 'Сб', slots: [{ time: '10:00', title: 'Female Titan Flexibility' }, { time: '12:00', title: 'Mobility Flow' }] },
  { day: 'Вс', slots: [{ time: '10:00', title: 'Wall Defense Recovery' }, { time: '12:00', title: 'Breath & Focus' }] },
]

export function ScheduleSection() {
  return (
    <section id="schedule" className="relative bg-background bg-grain">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="flex flex-col items-start gap-5">
          <SectionLabel>Расписание</SectionLabel>
          <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold uppercase leading-[1.02] tracking-tight text-balance">
            Weekly Training Schedule
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {SCHEDULE.map((day) => (
            <div
              key={day.day}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-gold/50"
            >
              <div className="border-b border-border bg-secondary py-3 text-center">
                <span className="text-xs font-semibold uppercase tracking-[0.28em] text-olive-foreground">
                  {day.day}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                {day.slots.map((slot) => (
                  <div
                    key={slot.time}
                    className="rounded-xl border border-border/70 bg-background/60 p-3 transition-colors hover:border-gold/40"
                  >
                    <p className="font-serif text-xl text-bronze">{slot.time}</p>
                    <p className="mt-1 text-sm leading-snug text-foreground">{slot.title}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <BrandEmblem className="h-9 w-auto opacity-90" />
          <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
            Расписание обновляется еженедельно · Запись обязательна
          </p>
        </div>
      </div>
    </section>
  )
}
