import type { GlobalConfig } from 'payload'
import { isBoardOrAdmin } from '@/access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: { group: 'Settings' },
  access: { read: () => true, update: isBoardOrAdmin },
  fields: [
    {
      name: 'schoolName',
      label: 'School name',
      type: 'text',
      defaultValue: 'Fruitville Elementary',
    },
    {
      name: 'contactEmail',
      label: 'PTO contact email',
      type: 'email',
      admin: { description: 'Shown to parents as the way to reach the PTO.' },
    },
    {
      name: 'joinUrl',
      label: '"Join PTO!" button link',
      type: 'text',
      defaultValue: '/join',
      admin: {
        description:
          'Where the orange "Join PTO!" buttons go: a membership/dues page (MemberHub, Zeffy, etc.) or /join.',
      },
    },
    {
      name: 'donateUrl',
      label: 'Donate link',
      type: 'text',
      admin: { description: 'The PTO donation page (PayPal, Zeffy, etc.).' },
    },
    {
      type: 'row',
      fields: [
        { name: 'facebookUrl', label: 'Facebook page', type: 'text' },
        { name: 'instagramUrl', label: 'Instagram', type: 'text' },
      ],
    },
    {
      name: 'footerText',
      label: 'Footer note',
      type: 'textarea',
      admin: { description: 'Optional small print, e.g. "Fruitville PTO is a 501(c)(3) nonprofit."' },
    },
  ],
}
