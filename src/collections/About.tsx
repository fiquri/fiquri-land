import type { CollectionConfig } from 'payload'

export const About: CollectionConfig = {
  slug: 'about',
  timestamps: true,
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      // 2. Kita taruh di sini agar pasti tidak ada error "known properties"
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
    },
    {
      name: 'summary',
      type: 'richText',
      label: 'Summary',
      required: true,
    },
    {
      name: 'created_by',
      type: 'relationship',
      relationTo: 'users',
      admin: { hidden: true },
    }
  ],
}