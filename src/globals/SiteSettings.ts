import type { GlobalConfig } from 'payload'

import { authenticated } from '../access/authenticated'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Nyukimali site settings',
  admin: { group: 'Nyukimali' },
  access: {
    read: () => true,
    update: authenticated,
  },
  fields: [
    {
      type: 'group',
      name: 'hero',
      label: 'Home page introduction',
      fields: [
        { name: 'eyebrow', type: 'text', defaultValue: 'Doroto Village · Singida, Tanzania' },
        {
          name: 'title',
          type: 'text',
          defaultValue: 'Honey that honours the habitat it comes from.',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          defaultValue:
            'Nyukimali brings together careful beekeeping, natural honey and a living commitment to the Itigi Thicket.',
          required: true,
        },
      ],
    },
    {
      type: 'group',
      name: 'contact',
      label: 'Contact details',
      fields: [
        { name: 'infoEmail', type: 'email', defaultValue: 'info@nyukimali.org' },
        { name: 'salesEmail', type: 'email', defaultValue: 'sales@nyukimali.org' },
        { name: 'phone', type: 'text', defaultValue: '+255 713 772 609' },
        { name: 'whatsAppNumber', type: 'text', defaultValue: '255713772609' },
      ],
    },
  ],
}
