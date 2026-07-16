import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { SectionLabel } from '@/components/section-label'
import { CtaButton } from '@/components/cta-button'
import { BrandEmblem } from '@/components/brand'

export function AboutSection() {
  return (
    <section id="about" className="relative bg-background bg-grain">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          {/* Copy */}
          <div>
            <SectionLabel>О студии</SectionLabel>
            <h2 className="mt-6 font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold uppercase leading-[1.02] tracking-tight text-balance">
              The Scout Training Academy
            </h2>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Внутри Стен каждое движение имеет значение. Вдохновленная дисциплиной сильнейших
                солдат человечества, наша академия превращает классический реформер-пилатес в
                элитную систему подготовки.
              </p>
              <p>
                Сила, контроль, баланс и выносливость — основа каждого рекрута. Мы тренируем тело и
                волю, чтобы вы двигались с точностью, уверенностью и свободой.
              </p>
            </div>
            <CtaButton href="#join" variant="olive" className="mt-9">
              Узнать больше
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </CtaButton>
          </div>

          {/* Image trio */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
              <Image
                src="/about1.jpg"
                alt="Training hall interior"
                fill
                className="object-cover"
              />
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:gap-5">
              {/* Emblem banner tile */}
              <div className="relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-gold/25 bg-ink px-4 py-6 text-center">
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-grain opacity-40" />
                <BrandEmblem className="relative z-10 h-20 w-auto" />
                <p className="relative z-10 mt-4 text-[11px] uppercase tracking-[0.28em] text-gold">
                  Dedicate your heart
                </p>
              </div>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/about2.jpg"
                  alt="Reformer apparatus"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
