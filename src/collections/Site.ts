import type { CollectionConfig } from 'payload'


export const Site: CollectionConfig = {
  slug: 'site',
  timestamps: true, // <--- Ini otomatis membuat createdAt & updatedAt
  admin: {
    useAsTitle: 'parameter_id',
    group: 'Admin Menu', // Semua koleksi dengan nama grup ini akan berkumpul di sini
  },
  access: {
    create: ({ req: { user } })  => user?.role === 'admin',
    update: ({ req: { user } })  => user?.role === 'admin',
    delete: ({ req: { user } })  => user?.role === 'admin',
    read: ({ req: { user } })  => user?.role === 'admin',
  },
  fields: [
    {
      name: 'parameter_id',
      type: 'text',
      label: 'Parameter Id',
      required: true,
    },
     {
      name: 'seq',
      type: 'number',
      label: 'Seq',
      required: true,
    },
    {
      name: 'value',
      type: 'text',
      label: 'Value',
      required: true,
    },
    {
      name: 'description',
      type: 'text',
      label: 'Description'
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
    afterChange: [
      async ({ operation, doc, req, previousDoc }) => {
        // Gunakan payload.create untuk mencatat log
        await req.payload.create({
          collection: 'audit-logs',
          data: {
            action: operation, // 'create' atau 'update'
            collectionName: 'site',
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
