import { AnnouncementBar } from '@/components/home/AnnouncementBar'
import { EventCalendar } from '@/components/home/EventCalendar'
import { FeatureCards } from '@/components/home/FeatureCards'
import { GetInvolved } from '@/components/home/GetInvolved'
import { Hero } from '@/components/home/Hero'
import { NewsletterSignup } from '@/components/home/NewsletterSignup'
import { UpcomingEvents } from '@/components/home/UpcomingEvents'
import { getCalendarEvents, getUpcomingEvents } from '@/lib/events'
import { getPayloadClient } from '@/lib/payload-client'
import { getHomepage } from '@/lib/site'
import type { Sponsor } from '@/payload-types'

// Admin edits show up within a minute, no redeploy needed.
export const revalidate = 60

/** The chosen featured partner if it's still active, else a random active one. */
async function getFeaturedSponsor(chosen: number | Sponsor | null | undefined): Promise<Sponsor | null> {
  if (chosen && typeof chosen === 'object' && chosen.active) return chosen
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'sponsors',
    where: { active: { equals: true } },
    depth: 1,
    limit: 50,
  })
  return docs.length ? docs[Math.floor(Math.random() * docs.length)] : null
}

export default async function HomePage() {
  const homepage = await getHomepage()
  const [upcoming, calendarEvents, sponsor] = await Promise.all([
    getUpcomingEvents(4),
    getCalendarEvents(),
    getFeaturedSponsor(homepage.featuredSponsor),
  ])
  const [nextEvent = null, ...laterEvents] = upcoming

  return (
    <>
      <Hero homepage={homepage} />
      {homepage.announcementEnabled && homepage.announcementText && (
        <AnnouncementBar text={homepage.announcementText} link={homepage.announcementLink} />
      )}
      <NewsletterSignup heading={homepage.newsletterHeading || 'Subscribe to the PTO Newsletter'} />
      <FeatureCards sponsor={sponsor} nextEvent={nextEvent} />
      <GetInvolved heading={homepage.getInvolvedHeading || 'Get Involved!'} text={homepage.getInvolvedText} />
      <UpcomingEvents events={laterEvents} />
      <section className="px-6 py-10 lg:py-14">
        <div className="mx-auto max-w-[980px]">
          <EventCalendar
            events={calendarEvents.map((e) => ({
              id: e.id,
              slug: e.slug,
              label: e.calendarLabel || e.title,
              title: e.title,
              date: e.date,
              startTime: e.startTime,
              endTime: e.endTime,
              location: e.location,
            }))}
          />
        </div>
      </section>
    </>
  )
}
