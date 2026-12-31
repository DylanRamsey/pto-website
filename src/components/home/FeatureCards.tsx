import { asMedia } from '@/lib/media'
import type { Event, Sponsor } from '@/payload-types'
import { CaptionCard } from './CaptionCard'
import { SectionLabel } from './SectionLabel'

const SIZES = '(max-width: 640px) 100vw, 460px'

export function FeatureCards({ sponsor, nextEvent }: { sponsor: Sponsor | null; nextEvent: Event | null }) {
  if (!sponsor && !nextEvent) return null

  return (
    <section className="px-6 py-10 lg:py-14">
      <div className="mx-auto grid max-w-[980px] gap-10 sm:grid-cols-2 lg:gap-[60px]">
        {sponsor && (
          <div>
            <SectionLabel>Featured Business Partner</SectionLabel>
            <CaptionCard
              href={sponsor.website || '/sponsors'}
              caption={sponsor.name}
              image={asMedia(sponsor.logo)}
              fit="contain"
              align="center"
              sizes={SIZES}
              className="aspect-[4/3]"
            />
          </div>
        )}
        {nextEvent && (
          <div>
            <SectionLabel>Our Next Event!</SectionLabel>
            <CaptionCard
              href={`/events/${nextEvent.slug}`}
              caption={nextEvent.title}
              image={asMedia(nextEvent.headerImage)}
              align="center"
              sizes={SIZES}
              className="aspect-[4/3]"
            />
          </div>
        )}
      </div>
    </section>
  )
}
