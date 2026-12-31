import { cache } from 'react'
import { getPayloadClient } from '@/lib/payload-client'

// Globals used by the layout (header/footer) and pages. `cache` dedupes the
// reads within one request.
export const getSiteSettings = cache(async () =>
  (await getPayloadClient()).findGlobal({ slug: 'site-settings', depth: 0 }),
)

export const getNavigation = cache(async () =>
  (await getPayloadClient()).findGlobal({ slug: 'navigation', depth: 0 }),
)

export const getHomepage = cache(async () =>
  (await getPayloadClient()).findGlobal({ slug: 'homepage', depth: 1 }),
)
