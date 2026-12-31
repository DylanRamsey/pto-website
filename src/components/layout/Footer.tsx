import Link from 'next/link'
import { JoinButton } from './JoinButton'
import { Logo } from './Logo'
import { SmartLink } from './SmartLink'
import type { NavLink } from './types'

interface FooterProps {
  links: NavLink[]
  joinUrl: string
  footerText?: string | null
  facebookUrl?: string | null
  instagramUrl?: string | null
}

export function Footer({ links, joinUrl, footerText, facebookUrl, instagramUrl }: FooterProps) {
  const socials = [
    facebookUrl && { label: 'Facebook', href: facebookUrl },
    instagramUrl && { label: 'Instagram', href: instagramUrl },
  ].filter(Boolean) as { label: string; href: string }[]

  return (
    <footer className="border-t-[5px] border-pto-teal bg-pto-navy text-pto-cream">
      <div className="mx-auto flex max-w-[1320px] flex-col-reverse items-center gap-10 px-6 py-12 sm:flex-row sm:items-end sm:justify-between lg:px-8">
        <div className="flex flex-col items-center gap-8 sm:items-start">
          <nav aria-label="Footer">
            <ul className="flex flex-col items-center gap-2 sm:items-start">
              {links.map((l) => (
                <li key={l.url + l.label}>
                  <SmartLink href={l.url} className="font-roboto text-[22px] font-medium tracking-normal text-pto-cream transition-colors hover:text-white lg:text-[26px]">
                    {l.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
          <JoinButton href={joinUrl} />
          {(socials.length > 0 || footerText) && (
            <div className="flex flex-col items-center gap-2 text-sm text-pto-cream/70 sm:items-start">
              {socials.length > 0 && (
                <div className="flex gap-4">
                  {socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
              {footerText && <p className="max-w-md text-center sm:text-left">{footerText}</p>}
            </div>
          )}
        </div>
        <Link href="/" aria-label="Fruitville PTO home">
          <Logo className="w-[180px] lg:w-[234px]" />
        </Link>
      </div>
    </footer>
  )
}
