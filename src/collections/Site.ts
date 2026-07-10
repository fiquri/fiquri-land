import type { CollectionConfig } from 'payload'

export const Site: CollectionConfig = {
  slug: 'site',
  timestamps: true, // <--- Ini otomatis membuat createdAt & updatedAt
  admin: {
    useAsTitle: 'parameter_id',
  },
  access: {
    read: ({ req }) => {
      if (req.user) {
        return true;
      }
      const parameterId = req.query.parameter_id;
      if (!parameterId) return false;

      // Mengembalikan objek query agar data yang diambil otomatis terfilter
      return {
        'parameter_id': {
          equals: parameterId,
        },
      };
    },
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
