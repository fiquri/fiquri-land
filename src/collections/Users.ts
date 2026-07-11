import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
   {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'writer',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Writer', value: 'writer' },
      ],
      // Jika ingin admin yang bisa mengubah role user lain:
      access: {
        update: ({ req: { user } }) => user?.role === 'admin',
      },
   }
  ],
  hooks: {
    afterChange: [
      async ({ operation, doc, req, previousDoc }) => {
        // Gunakan payload.create untuk mencatat log
        await req.payload.create({
          collection: 'audit-logs',
          data: {
            action: operation, // 'create' atau 'update'
            collectionName: 'users',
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
