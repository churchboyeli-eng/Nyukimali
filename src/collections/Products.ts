import type { CollectionConfig } from 'payload'

import { authenticated } from '../access/authenticated'
import { authenticatedOrPublished } from '../access/authenticatedOrPublished'
import { populatePublishedAt } from '../hooks/populatePublishedAt'

export const Products: CollectionConfig = {
  slug: 'products',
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
      admin: { description: 'A concise, customer-facing description.' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Upload a clear product image. Add useful alt text in Media.' },
    },
    {
      name: 'availability',
      type: 'select',
      required: true,
      defaultValue: 'enquire',
      options: [
        { label: 'Available by enquiry', value: 'enquire' },
        { label: 'Coming soon', value: 'coming-soon' },
        { label: 'Temporarily unavailable', value: 'unavailable' },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Show this product on the home page.' },
    },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
  ],
  hooks: { beforeChange: [populatePublishedAt] },
  versions: { drafts: true, maxPerDoc: 25 },
}
