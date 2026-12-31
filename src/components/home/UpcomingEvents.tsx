import Link from 'next/link'
import { eventCaption } from '@/lib/event-caption'
import { asMedia } from '@/lib/media'
import type { Event } from '@/payload-types'
import { CaptionCard } from './CaptionCard'
import { SectionLabel } from './SectionLabel'

export function UpcomingEvents({ events }: { events: Event[] }) {
  if (events.length === 0) return null

  return (
    <section className="px-6 pt-10 lg:pt-12">
      <div className="mx-auto max-w-[980px]">
        <SectionLabel>Upcoming Events</SectionLabel>
        <div className="flex flex-col gap-6 lg:gap-[34px]">
          {events.map((e) => (
            <CaptionCard
              key={e.id}
              href={`/events/${e.slug}`}
              caption={eventCaption(e)}
              image={asMedia(e.headerImage)}
              sizes="(max-width: 1024px) 100vw, 980px"
              className="aspect-[16/7] sm:aspect-[980/240]"
            />
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <Link href="/events" className="group inline-flex items-center gap-2 text-[18px] font-medium text-pto-slate lg:text-[22px]">
            See All Events
            <svg className="h-5 w-5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
