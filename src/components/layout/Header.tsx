'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { JoinButton } from './JoinButton'
import { Logo } from './Logo'
import { SmartLink } from './SmartLink'
import type { NavLink } from './types'

interface HeaderProps {
  links: NavLink[]
  joinUrl: string
}

export function Header({ links, joinUrl }: HeaderProps) {
  const pathname = usePathname()
  // The drawer remembers which page it was opened on, so navigating to
  // another page closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null)

  // Lock page scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Desktop: first half of the links left of the logo, the rest right.
  const split = Math.ceil(links.length / 2)
  const left = links.slice(0, split)
  const right = links.slice(split)

  const isActive = (url: string) => url.startsWith('/') && (pathname === url || pathname.startsWith(url + '/'))
  const linkClass = (url: string) =>
    `font-roboto text-[18px] font-medium tracking-normal text-white transition-opacity hover:opacity-80 ${
      isActive(url) ? 'underline decoration-2 underline-offset-8' : ''
    }`

  return (
    <header className="relative z-40 border-b-[5px] border-pto-orange bg-pto-teal shadow-[0_4px_6px_rgba(0,0,0,0.15)]">
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center px-4 lg:h-[118px] lg:px-8">
        {/* Mobile: menu button */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="-ml-2 rounded-md p-2 text-white lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
        >
          <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Desktop: left links */}
        <nav aria-label="Main" className="hidden flex-1 items-center justify-between gap-6 pr-10 lg:flex">
          {left.map((l) => (
            <SmartLink key={l.url + l.label} href={l.url} className={linkClass(l.url)}>
              {l.label}
            </SmartLink>
          ))}
        </nav>

        {/* Logo: overlaps the bottom edge of the bar */}
        <Link
          href="/"
          aria-label="Fruitville PTO home"
          className="absolute left-1/2 top-1 -translate-x-1/2 lg:static lg:mx-2 lg:translate-x-0 lg:self-start lg:pt-1"
        >
          <Logo priority className="w-[96px] lg:w-[184px]" />
        </Link>

        {/* Desktop: right links + Join */}
        <nav aria-label="More" className="hidden flex-1 items-center justify-between gap-6 pl-10 lg:flex">
          {right.map((l) => (
            <SmartLink key={l.url + l.label} href={l.url} className={linkClass(l.url)}>
              {l.label}
            </SmartLink>
          ))}
          <JoinButton href={joinUrl} />
        </nav>

        {/* Mobile: Join on the right */}
        <div className="ml-auto lg:hidden">
          <JoinButton href={joinUrl} className="px-3 py-2 text-[15px]" />
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        className={`fixed left-0 top-0 z-50 flex h-full w-80 max-w-[85vw] flex-col bg-pto-navy shadow-2xl transition-transform duration-300 lg:hidden ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <Logo className="w-[64px]" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-md p-2 text-white/80 hover:text-white"
            aria-label="Close menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
          {links.map((l) => (
            <SmartLink
              key={l.url + l.label}
              href={l.url}
              className={`rounded-lg px-3 py-3 font-roboto text-[18px] text-pto-cream hover:bg-white/10 ${
                isActive(l.url) ? 'bg-white/10' : ''
              }`}
            >
              {l.label}
            </SmartLink>
          ))}
          <JoinButton href={joinUrl} className="mt-4" />
        </nav>
      </div>
    </header>
  )
}
