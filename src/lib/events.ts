import { getPayloadClient } from '@/lib/payload-client'
import { startOfTodayISO } from '@/lib/dates'

/** Published events from today on, soonest first. */
export async function getUpcomingEvents(limit: number) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'events',
    where: {
      and: [
        { status: { equals: 'published' } },
        { date: { greater_than_equal: startOfTodayISO() } },
      ],
    },
    sort: 'date',
    depth: 1,
    limit,
  })
  return docs
}

/** Every published event in a window around now, for the calendar. */
export async function getCalendarEvents() {
  const payload = await getPayloadClient()
  const from = new Date()
  from.setMonth(from.getMonth() - 12)
  const { docs } = await payload.find({
    collection: 'events',
    where: {
      and: [
        { status: { equals: 'published' } },
        { date: { greater_than_equal: from.toISOString() } },
      ],
    },
    sort: 'date',
    depth: 0,
    limit: 500,
    select: { title: true, calendarLabel: true, slug: true, date: true, startTime: true, endTime: true, location: true },
  })
  return docs
}
