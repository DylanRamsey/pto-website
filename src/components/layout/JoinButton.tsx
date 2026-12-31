import { SmartLink } from './SmartLink'

export function JoinButton({ href, className = '' }: { href: string; className?: string }) {
  return (
    <SmartLink
      href={href}
      className={`inline-flex items-center justify-center rounded-[6px] bg-pto-orange px-6 py-3 font-roboto text-[18px] font-medium tracking-normal text-white shadow-sm transition hover:brightness-110 ${className}`}
    >
      Join PTO!
    </SmartLink>
  )
}
