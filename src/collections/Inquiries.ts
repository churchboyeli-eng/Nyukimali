import type { CollectionConfig } from 'payload'

import { authenticated } from '../access/authenticated'

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  admin: {
    defaultColumns: ['interest', 'name', 'email', 'createdAt'],
    group: 'Nyukimali',
    useAsTitle: 'name',
  },
  access: {
    create: () => false,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  fields: [
    {
      name: 'interest',
      type: 'select',
      required: true,
      options: [
        { label: 'Honey products', value: 'products' },
        { label: 'Plan a visit', value: 'visit' },
        { label: 'Partnership', value: 'partnership' },
        { label: 'General', value: 'general' },
      ],
    },
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'preferredDate', type: 'date' },
    { name: 'groupSize', type: 'number', min: 1 },
    { name: 'message', type: 'textarea', required: true },
    { name: 'status', type: 'select', defaultValue: 'new', options: ['new', 'in-progress', 'closed'] },
  ],
}
