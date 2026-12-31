// The school is in Sarasota, FL. Format and compare dates in that time zone
// so a server running in UTC (Vercel) agrees with parents' clocks.
export const SCHOOL_TZ = 'America/New_York'

/** Today's date in the school's time zone as YYYY-MM-DD. */
export function todayYMD(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: SCHOOL_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

/**
 * Payload stores "day only" dates as an ISO timestamp near midday UTC of the
 * chosen day, so comparing against midnight UTC of today keeps today's
 * events "upcoming" all day.
 */
export const startOfTodayISO = (now = new Date()) => `${todayYMD(now)}T00:00:00.000Z`

/** "Oct 26th" */
export function formatShortDate(iso: string): string {
  const d = new Date(iso)
  const month = d.toLocaleDateString('en-US', { month: 'short', timeZone: SCHOOL_TZ })
  const day = Number(d.toLocaleDateString('en-US', { day: 'numeric', timeZone: SCHOOL_TZ }))
  return `${month} ${day}${ordinal(day)}`
}

function ordinal(n: number): string {
  if (n % 100 >= 11 && n % 100 <= 13) return 'th'
  return ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[n % 10] ?? 'th'
}
