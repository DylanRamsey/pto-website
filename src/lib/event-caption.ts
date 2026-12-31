import { formatShortDate } from '@/lib/dates'
import type { Event } from '@/payload-types'

/** "Trunk-or-treat | Oct 26th 6:00pm" (the homepage card caption). */
export function eventCaption(e: Pick<Event, 'title' | 'date' | 'startTime'>): string {
  return [e.title, [formatShortDate(e.date), e.startTime].filter(Boolean).join(' ')].join(' | ')
}
