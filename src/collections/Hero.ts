import type { CollectionConfig } from 'payload'

export const Hero: CollectionConfig = {
  slug: 'hero',
  timestamps: true, // <--- Ini otomatis membuat createdAt & updatedAt
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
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
      name: 'cta button',
      type: 'text',
      label: 'Cta Button',
      required: true,
    },
    {
      name: 'created_by',
      type: 'relationship',
      relationTo: 'users',
      admin: { hidden: true }, // Disembunyikan dari tabel index
    }
  ],
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        // Hanya isi created_by saat pertama kali buat (create)
        if (operation === 'create' && req.user) {
          data.created_by = req.user.id;
        }
        return data;
      },
    ],
  },
}
