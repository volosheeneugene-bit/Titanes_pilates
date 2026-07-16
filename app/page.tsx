import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { AboutSection } from '@/components/about-section'
import { InstructorsSection } from '@/components/instructors-section'
import { ScheduleSection } from '@/components/schedule-section'
import { JoinSection } from '@/components/join-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <AboutSection />
        <InstructorsSection />
        <ScheduleSection />
        <JoinSection />
      </main>
      <SiteFooter />
    </div>
  )
}
