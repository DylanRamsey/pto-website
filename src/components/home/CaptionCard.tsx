import Image from 'next/image'
import { SmartLink } from '@/components/layout/SmartLink'
import type { Media } from '@/payload-types'

interface CaptionCardProps {
  href: string
  caption: string
  image: Media | null
  /** Logos sit inside the card; photos fill it. */
  fit?: 'cover' | 'contain'
  className?: string
  sizes: string
  /** Shown when there's no image. */
  fallback?: 'teal' | 'navy'
  align?: 'left' | 'center'
}

/** Image card with a translucent caption bar along the bottom (homepage design). */
export function CaptionCard({ href, caption, image, fit = 'cover', className = '', sizes, fallback = 'teal', align = 'left' }: CaptionCardProps) {
  return (
    <SmartLink
      href={href}
      className={`group relative block overflow-hidden rounded-[6px] bg-white shadow-sm ring-1 ring-black/5 ${className}`}
    >
      {image?.url ? (
        <Image
          src={image.url}
          alt={image.alt || caption}
          fill
          sizes={sizes}
          className={`${fit === 'contain' ? 'object-contain p-4 pb-16' : 'object-cover'} transition-transform duration-500 group-hover:scale-[1.03]`}
        />
      ) : (
        <div className={`absolute inset-0 ${fallback === 'navy' ? 'bg-pto-navy' : 'bg-gradient-to-br from-pto-teal to-pto-navy'}`} />
      )}
      <div className="absolute inset-x-0 bottom-0 bg-black/50 px-4 py-3 lg:px-5 lg:py-4">
        <p className={`line-clamp-2 text-[18px] leading-tight text-white sm:text-[22px] lg:text-[28px] ${align === 'center' ? 'text-center' : ''}`}>{caption}</p>
      </div>
    </SmartLink>
  )
}
