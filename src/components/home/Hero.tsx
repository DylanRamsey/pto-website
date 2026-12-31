import { asMedia } from '@/lib/media'
import type { Homepage } from '@/payload-types'
import { HeroSlideshow } from './HeroSlideshow'

export function Hero({ homepage }: { homepage: Homepage }) {
  const slides = (homepage.heroImages ?? [])
    .map((row) => asMedia(row.image))
    .filter((m): m is NonNullable<typeof m> => Boolean(m?.url))
    .map((m) => ({ url: m.url!, alt: m.alt }))

  return (
    <section className="border-b-[5px] border-pto-orange">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 pb-12 pt-20 lg:grid-cols-[1fr_420px] lg:gap-16 lg:pb-12 lg:pt-24">
        <div className="text-center lg:text-left">
          {homepage.heroKicker && (
            <p className="mb-2 font-roboto text-[13px] uppercase tracking-normal">{homepage.heroKicker}</p>
          )}
          <h1 className="text-balance font-roboto text-[32px] font-bold leading-[1.15] tracking-normal text-pto-navy sm:text-[40px] lg:text-[44px]">
            {homepage.heroHeadline}
            {homepage.heroHeadlineAccent && (
              <>
                <br />
                <span className="text-pto-orange-soft">{homepage.heroHeadlineAccent}</span>
              </>
            )}
          </h1>
          {homepage.heroText && (
            <p className="mx-auto mt-4 max-w-[600px] font-roboto text-[18px] leading-snug tracking-normal lg:mx-0 lg:text-[23px]">
              {homepage.heroText}
            </p>
          )}
        </div>
        {slides.length > 0 && <HeroSlideshow slides={slides} />}
      </div>
    </section>
  )
}
