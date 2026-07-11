import type { CollectionConfig } from 'payload'
import { lexicalEditor, FixedToolbarFeature, HeadingFeature, BoldFeature, ItalicFeature } from '@payloadcms/richtext-lexical'
import { getCollectionLimit } from '@/lib/rule/limitUtils';

export const About: CollectionConfig = {
  slug: 'about',
  labels: {
    singular: 'About',
    plural: 'About',
  },
  timestamps: true,
  admin: {
    useAsTitle: 'title',
    components: {
      beforeListTable: ['@/components/wrappers/AboutLimit'] ,    
    },
  },
  access: {
    read: () => true,
    create: async ({ req }) => {
      const { limit, total } = await getCollectionLimit(req.payload, 'about', 'about_limit');
      return total < limit;
    },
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
      name: 'created_by',
      type: 'relationship',
      relationTo: 'users',
      admin: { hidden: true },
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
            collectionName: 'about',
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