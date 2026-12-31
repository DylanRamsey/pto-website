/**
 * Fills a NON-production database with sample homepage content (events, a
 * business partner, slideshow photos) so the design can be previewed.
 *
 *   DATABASE_URI=<neon dev or staging branch URL> ALLOW_SAMPLE_SEED=1 \
 *     npm run payload run scripts/seed-sample.ts
 *
 * Placeholder images are generated and uploaded to UploadThing.
 */
import sharp from 'sharp'
import { getPayload } from 'payload'
import config from '@payload-config'
import { slugify } from '@/fields/slug'

if (process.env.ALLOW_SAMPLE_SEED !== '1' || !process.env.DATABASE_URI) {
  console.error(
    'Refusing to seed: set ALLOW_SAMPLE_SEED=1 and point DATABASE_URI at a dev/staging branch (never production).',
  )
  process.exit(1)
}

const payload = await getPayload({ config })

async function placeholder(label: string, from: string, to: string, w = 1600, h = 900) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <text x="50%" y="50%" font-family="Helvetica, Arial" font-size="${Math.round(h / 9)}" font-weight="700"
      fill="rgba(255,255,255,0.85)" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`
  const data = await sharp(Buffer.from(svg)).jpeg({ quality: 80 }).toBuffer()
  const name = `sample-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.jpg`
  const doc = await payload.create({
    collection: 'media',
    data: { alt: `Sample image: ${label}` },
    file: { data, mimetype: 'image/jpeg', name, size: data.length },
  })
  return doc.id
}

const day = (offset: number) => {
  const d = new Date()
  d.setUTCDate(d.getUTCDate() + offset)
  return `${d.toISOString().slice(0, 10)}T12:00:00.000Z`
}

const TEAL = '#57c5ca', NAVY = '#1f3f52', ORANGE = '#ed7701', SLATE = '#416677'

console.log('Uploading placeholder images…')
// One at a time: UploadThing rejects bursts of parallel uploads.
const images: number[] = []
for (const [label, from, to, w, h] of [
  ['Volunteers', TEAL, NAVY],
  ['Teacher Lunch', ORANGE, NAVY],
  ['Field Day', SLATE, TEAL],
  ['Partner Logo', '#ffffff', '#e5e5e5', 1000, 1000],
  ['Spirit Night', NAVY, SLATE],
  ['Fleet Meeting', TEAL, '#bfe9eb'],
  ['Movie Night', ORANGE, '#f88a3a'],
  ['Storybook Parade', SLATE, NAVY],
  ['Winter Concert', NAVY, TEAL],
] as [string, string, string, number?, number?][]) {
  images.push(await placeholder(label, from, to, w, h))
}
const [hero1, hero2, hero3, partner, culvers, fleet, movie, parade, concert] = images

const sponsor = await payload.create({
  collection: 'sponsors',
  data: { name: 'Sample Business Partner', logo: partner, website: 'https://example.com', tier: 'gold', active: true },
})

const events = [
  { title: 'Winter Concert', category: 'family-night', date: day(-11), startTime: '6:00pm', headerImage: concert },
  { title: 'Spirit Night: Culver’s', calendarLabel: 'Spirit Night', category: 'fundraiser', date: day(8), startTime: '5:00pm', endTime: '8:00pm', location: 'Culver’s, Fruitville Rd', headerImage: culvers },
  { title: 'Fleet Meetings | Volunteers Needed!', calendarLabel: 'Fleet Meet', category: 'meeting', date: day(16), startTime: '8:15am', location: 'School cafeteria', headerImage: fleet },
  { title: 'Family Movie Night', calendarLabel: 'Movie Night', category: 'family-night', date: day(25), startTime: '6:00pm', headerImage: movie },
  { title: 'Storybook Parade', category: 'spirit-day', date: day(32), startTime: '8:45am', headerImage: parade },
] as const

for (const e of events) {
  await payload.create({ collection: 'events', data: { ...e, slug: slugify(e.title), status: 'published' } })
}

await payload.updateGlobal({
  slug: 'homepage',
  data: { heroImages: [{ image: hero1 }, { image: hero2 }, { image: hero3 }], featuredSponsor: sponsor.id },
})

console.log(`Seeded ${events.length} events, 1 partner, 3 slideshow photos.`)
process.exit(0)
