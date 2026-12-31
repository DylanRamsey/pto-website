import type { GlobalConfig } from 'payload'
import { isBoardOrAdmin } from '@/access'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Homepage',
  admin: { group: 'Settings' },
  access: { read: () => true, update: isBoardOrAdmin },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          fields: [
            {
              name: 'heroKicker',
              label: 'Small heading',
              type: 'text',
              defaultValue: 'Fruitville Elementary PTO',
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'heroHeadline',
                  label: 'Headline (navy)',
                  type: 'text',
                  defaultValue: 'Parents & Teachers, for our',
                },
                {
                  name: 'heroHeadlineAccent',
                  label: 'Headline second line (orange)',
                  type: 'text',
                  defaultValue: 'student’s education',
                },
              ],
            },
            {
              name: 'heroText',
              label: 'Intro text',
              type: 'textarea',
              defaultValue:
                'Parents & Teachers, working to provide the best possible education and community for Fruitville Elementary families',
            },
            {
              name: 'heroImages',
              label: 'Slideshow photos',
              type: 'array',
              maxRows: 6,
              admin: {
                description:
                  'Photos that rotate beside the headline. Landscape photos of volunteers and events work best.',
              },
              fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
            },
          ],
        },
        {
          label: 'Announcement',
          fields: [
            {
              name: 'announcementEnabled',
              label: 'Show announcement banner',
              type: 'checkbox',
              defaultValue: false,
            },
            {
              name: 'announcementText',
              label: 'Announcement',
              type: 'text',
              admin: {
                description: 'One short line shown above the hero, e.g. "Book Fair is this week!"',
              },
            },
            { name: 'announcementLink', label: 'Announcement link', type: 'text' },
          ],
        },
        {
          label: 'Sections',
          fields: [
            {
              name: 'newsletterHeading',
              label: 'Newsletter heading',
              type: 'text',
              defaultValue: 'Subscribe to the PTO Newsletter to Stay Up To Date on Events and Information!',
            },
            {
              name: 'featuredSponsor',
              label: 'Featured Business Partner',
              type: 'relationship',
              relationTo: 'sponsors',
              admin: {
                description:
                  'Shown beside "Our Next Event!". Leave blank to pick a random active partner on each visit.',
              },
            },
            {
              name: 'getInvolvedHeading',
              label: '"Get Involved" heading',
              type: 'text',
              defaultValue: 'Get Involved!',
            },
            {
              name: 'getInvolvedText',
              label: '"Get Involved" text',
              type: 'textarea',
              defaultValue:
                'The PTO needs YOUR help making our school a great community. Any help given is so appreciated and welcomed. Whether it’s setting up lunch for teacher appreciation, helping count laps for the jog-a-thon, or attending a PTO meeting. We want YOU to join us!',
            },
          ],
        },
      ],
    },
  ],
}
