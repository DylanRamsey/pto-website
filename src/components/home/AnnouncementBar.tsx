import { SmartLink } from '@/components/layout/SmartLink'

export function AnnouncementBar({ text, link }: { text: string; link?: string | null }) {
  const body = <span className="font-medium">{text}</span>
  return (
    <div className="bg-pto-navy px-4 py-2 text-center text-[15px] text-pto-cream">
      {link ? (
        <SmartLink href={link} className="underline-offset-4 hover:underline">
          {body} →
        </SmartLink>
      ) : (
        body
      )}
    </div>
  )
}
