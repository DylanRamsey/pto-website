import type { Field, GlobalConfig } from 'payload'
import { isBoardOrAdmin } from '@/access'

const linkFields: Field[] = [
  {
    type: 'row',
    fields: [
      { name: 'label', type: 'text', required: true },
      {
        name: 'url',
        label: 'Link',
        type: 'text',
        required: true,
        admin: { description: 'A page on this site (/events) or a full web address.' },
      },
    ],
  },
]

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Navigation',
  admin: { group: 'Settings' },
  access: { read: () => true, update: isBoardOrAdmin },
  fields: [
    {
      name: 'headerLinks',
      label: 'Header menu',
      type: 'array',
      maxRows: 8,
      admin: {
        description:
          'Menu links in order. On desktop the first half sits left of the logo and the rest to the right. The "Join PTO!" button is added automatically.',
      },
      fields: linkFields,
      defaultValue: [
        { label: 'Fruitville Website', url: 'https://www.sarasotacountyschools.net/fruitville' },
        { label: 'Events', url: '/events' },
        { label: 'Our Community', url: '/community' },
        { label: 'Become a Sponsor', url: '/sponsors' },
        { label: 'Donate', url: '/donate' },
        { label: 'About', url: '/about' },
      ],
    },
    {
      name: 'footerLinks',
      label: 'Footer menu',
      type: 'array',
      maxRows: 10,
      fields: linkFields,
      defaultValue: [
        { label: 'Events', url: '/events' },
        { label: 'Our Community', url: '/community' },
        { label: 'Donate', url: '/donate' },
        { label: 'Business Partners', url: '/sponsors' },
        { label: 'About', url: '/about' },
      ],
    },
  ],
}
