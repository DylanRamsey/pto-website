'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

type Slide = { url: string; alt: string }

const INTERVAL_MS = 6000

export function HeroSlideshow({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (slides.length < 2 || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS)
    return () => clearInterval(id)
  }, [slides.length, paused])

  return (
    <div
      className="w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Orange block offset behind the photo */}
      <div className="relative mr-3 mb-3">
        <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[6px] bg-pto-orange" aria-hidden="true" />
        <div className="relative aspect-[5/3] overflow-hidden rounded-[6px] bg-pto-teal-light shadow-md">
          {slides.map((s, i) => (
            <Image
              key={s.url}
              src={s.url}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="(max-width: 1024px) 100vw, 420px"
              className={`object-cover transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
              aria-hidden={i !== index}
            />
          ))}
        </div>
      </div>
      {slides.length > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {slides.map((s, i) => (
            <button
              key={s.url}
              type="button"
              onClick={() => setIndex(i)}
              className={`h-2 w-2 rounded-full transition-colors ${i === index ? 'bg-pto-teal' : 'bg-pto-teal-light hover:bg-pto-teal/60'}`}
              aria-label={`Show photo ${i + 1} of ${slides.length}`}
              aria-current={i === index}
            />
          ))}
        </div>
      )}
    </div>
  )
}
