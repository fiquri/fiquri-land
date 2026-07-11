import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'created_by',
      type: 'relationship',
      relationTo: 'users',
      admin: { hidden: true }, // Disembunyikan dari tabel index
    },
  ],
  upload: true,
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
    afterChange: [
      async ({ operation, doc, req, previousDoc }) => {
        // Gunakan payload.create untuk mencatat log
        await req.payload.create({
          collection: 'audit-logs',
          data: {
            action: operation, // 'create' atau 'update'
            collectionName: 'media',
            documentId: doc.id.toString(),
            user: req.user?.id,
            changes: {
              before: previousDoc,
              after: doc,
            },
          },
        });
      },
    ],
  },
}
