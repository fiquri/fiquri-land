import type { CollectionConfig } from 'payload'
import { lexicalEditor, FixedToolbarFeature, HeadingFeature, BoldFeature, ItalicFeature } from '@payloadcms/richtext-lexical'


export const Experiences: CollectionConfig = {
  slug: 'experiences',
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
      editor: lexicalEditor({
        features: ({ defaultFeatures }) => [
          ...defaultFeatures,
            FixedToolbarFeature(), // <--- Import fitur ini
            HeadingFeature(),
            BoldFeature(),
            ItalicFeature(),
        ],
      }),
    },
    {
      name: 'skills',
      type: 'array',
      label: 'Skills',
      fields: [
       {
          name: 'skillName',
          type: 'text',
          label: 'Skill Name',
       }
      ]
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
            collectionName: 'experiences',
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
