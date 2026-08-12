import type { CollectionConfig } from 'payload'

import { authenticated } from '../access/authenticated'
import { authenticatedOrPublished } from '../access/authenticatedOrPublished'
import { populatePublishedAt } from '../hooks/populatePublishedAt'

export const Experiences: CollectionConfig = {
  slug: 'experiences',
  admin: {
    defaultColumns: ['name', 'availability', 'updatedAt'],
    group: 'Nyukimali',
    useAsTitle: 'name',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      admin: { description: 'Describe the experience without medical or therapeutic claims.' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional experience photograph.' },
    },
    {
      name: 'availability',
      type: 'select',
      required: true,
      defaultValue: 'enquire',
      options: [
        { label: 'Available by enquiry', value: 'enquire' },
        { label: 'Interest list', value: 'interest-list' },
        { label: 'Coming soon', value: 'coming-soon' },
      ],
    },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
  ],
  hooks: { beforeChange: [populatePublishedAt] },
  versions: { drafts: true, maxPerDoc: 25 },
}
