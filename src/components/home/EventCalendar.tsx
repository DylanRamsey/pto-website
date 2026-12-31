'use client'

// Adapted from Sarasota Plus's EventCalendar: month grid with a click-to-open
// day popup, restyled to the PTO design (school-year title, month arrows
// above a navy frame, orange event dots).

import Link from 'next/link'
import { useMemo, useRef, useState } from 'react'

const DAYS = ['Sun', 'Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat']
const TZ = 'America/New_York'

export interface CalendarEvent {
  id: number | string
  slug: string
  label: string
  title: string
  date: string
  startTime?: string | null
  endTime?: string | null
  location?: string | null
}

/** Year/month/day of an ISO date as the school sees it (Eastern time). */
function ymd(iso: string) {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(new Date(iso))
    .split('-')
    .map(Number)
  return { y, m: m - 1, d }
}

/** School years run August to July: Oct 2026 → "2026-2027". */
const schoolYear = (y: number, m: number) => (m >= 7 ? `${y}-${y + 1}` : `${y - 1}-${y}`)

interface Popup {
  day: number
  events: CalendarEvent[]
  x: number
  y: number
}

export function EventCalendar({ events }: { events: CalendarEvent[] }) {
  const today = ymd(new Date().toISOString())
  const containerRef = useRef<HTMLDivElement>(null)
  const [view, setView] = useState({ y: today.y, m: today.m })
  const [popup, setPopup] = useState<Popup | null>(null)

  const byDay = useMemo(() => {
    const map: Record<number, CalendarEvent[]> = {}
    for (const e of events) {
      const d = ymd(e.date)
      if (d.y === view.y && d.m === view.m) (map[d.d] ??= []).push(e)
    }
    return map
  }, [events, view])

  const firstDay = new Date(view.y, view.m, 1).getDay()
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate()
  const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7
  const monthName = new Date(view.y, view.m).toLocaleDateString('en-US', { month: 'long' })

  const shift = (delta: number) => {
    setPopup(null)
    setView(({ y, m }) => {
      const n = m + delta
      return { y: y + Math.floor(n / 12), m: ((n % 12) + 12) % 12 }
    })
  }

  const openDay = (day: number, e: React.MouseEvent<HTMLElement>) => {
    const box = containerRef.current?.getBoundingClientRect()
    if (!box) return
    const cell = e.currentTarget.getBoundingClientRect()
    // Relative to the calendar, so the popup scrolls with the page; kept
    // inside the calendar's width (the popup is 288px wide).
    const x = Math.max(0, Math.min(cell.left - box.left, box.width - 300))
    setPopup({ day, events: byDay[day], x, y: cell.bottom - box.top })
  }

  const isToday = (d: number) => d === today.d && view.m === today.m && view.y === today.y

  return (
    <div ref={containerRef} className="relative">
      {/* Title row */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[22px] font-semibold text-pto-slate lg:text-[30px]">{schoolYear(view.y, view.m)} Calendar</h2>
        <div className="flex items-center gap-3 text-[22px] font-medium text-pto-slate lg:text-[28px]">
          <button type="button" onClick={() => shift(-1)} className="rounded p-1 hover:bg-pto-cream" aria-label="Previous month">
            <Arrow dir="left" />
          </button>
          <span className="min-w-[7ch] text-center" aria-live="polite">
            {monthName}
          </span>
          <button type="button" onClick={() => shift(1)} className="rounded p-1 hover:bg-pto-cream" aria-label="Next month">
            <Arrow dir="right" />
          </button>
        </div>
      </div>

      {/* Navy frame */}
      <div className="rounded-[6px] border-2 border-black bg-pto-navy p-3 sm:p-6 sm:pt-4">
        <p className="mb-3 text-[22px] font-medium text-pto-cream sm:mb-4 lg:text-[30px]">
          {monthName} {view.y}
        </p>
        <div className="grid grid-cols-7 overflow-hidden rounded-[4px] border-l-2 border-t-2 border-black bg-pto-cream">
          {DAYS.map((d) => (
            <div key={d} className="border-b-2 border-r-2 border-black py-2 text-center text-[12px] text-black sm:text-[18px]">
              {d}
            </div>
          ))}
          {Array.from({ length: totalCells }).map((_, i) => {
            const day = i - firstDay + 1
            const valid = day >= 1 && day <= daysInMonth
            const dayEvents = valid ? (byDay[day] ?? []) : []
            const has = dayEvents.length > 0
            return (
              <div
                key={i}
                onClick={has ? (e) => openDay(day, e) : undefined}
                onKeyDown={has ? (e) => (e.key === 'Enter' || e.key === ' ') && openDay(day, e as unknown as React.MouseEvent<HTMLElement>) : undefined}
                role={has ? 'button' : undefined}
                tabIndex={has ? 0 : undefined}
                aria-label={has ? `${monthName} ${day}: ${dayEvents.map((e) => e.title).join(', ')}` : undefined}
                className={`relative min-h-[56px] border-b-2 border-r-2 border-black p-1 sm:min-h-[100px] sm:p-2 ${
                  has ? 'cursor-pointer hover:bg-white' : ''
                } ${!valid ? 'bg-pto-cream/60' : ''}`}
              >
                {valid && (
                  <>
                    <span
                      className={`absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full text-[10px] sm:right-1.5 sm:top-1.5 sm:text-[11px] ${
                        isToday(day) ? 'bg-pto-orange text-white' : 'text-pto-slate/60'
                      }`}
                    >
                      {day}
                    </span>
                    {/* Desktop: dot + label. Mobile: dots only. */}
                    <ul className="mt-6 hidden flex-col gap-1 sm:flex">
                      {dayEvents.slice(0, 2).map((e) => (
                        <li key={e.id} className="flex items-center gap-1.5 font-poppins text-[11px] font-semibold leading-tight tracking-normal text-black">
                          <span className="h-2 w-2 shrink-0 rounded-full bg-pto-orange" aria-hidden="true" />
                          <span className="truncate">{e.label}</span>
                        </li>
                      ))}
                      {dayEvents.length > 2 && <li className="pl-3.5 text-[11px] text-pto-slate">+{dayEvents.length - 2} more</li>}
                    </ul>
                    {has && (
                      <div className="absolute bottom-1.5 left-1.5 flex gap-1 sm:hidden">
                        {dayEvents.slice(0, 3).map((e) => (
                          <span key={e.id} className="h-1.5 w-1.5 rounded-full bg-pto-orange" />
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {popup && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setPopup(null)} />
          <div
            className="absolute z-50 w-72 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl"
            style={{ top: popup.y + 8, left: popup.x }}
            role="dialog"
            aria-label={`Events on ${monthName} ${popup.day}`}
          >
            <div className="flex items-center justify-between bg-pto-navy px-4 py-3">
              <p className="text-sm font-semibold text-white">
                {new Date(view.y, view.m, popup.day).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </p>
              <button type="button" onClick={() => setPopup(null)} className="text-white/70 hover:text-white" aria-label="Close">
                ✕
              </button>
            </div>
            <ul className="max-h-64 divide-y divide-gray-100 overflow-y-auto">
              {popup.events.map((e) => (
                <li key={e.id}>
                  <Link href={`/events/${e.slug}`} onClick={() => setPopup(null)} className="flex gap-3 px-4 py-3 hover:bg-pto-cream">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-pto-orange" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-black">{e.title}</span>
                      {(e.startTime || e.endTime) && (
                        <span className="block text-xs text-gray-600">
                          {e.startTime}
                          {e.endTime ? ` – ${e.endTime}` : ''}
                        </span>
                      )}
                      {e.location && <span className="block truncate text-xs text-gray-500">{e.location}</span>}
                      <span className="mt-1 block text-xs font-medium text-pto-orange">View event →</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  )
}

function Arrow({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg className="h-6 w-6 lg:h-7 lg:w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d={dir === 'left' ? 'M10 19l-7-7m0 0l7-7m-7 7h18' : 'M14 5l7 7m0 0l-7 7m7-7H3'}
      />
    </svg>
  )
}
