import { GlobalConfig } from 'payload';

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Settings',
  access: {
    read: () => true, // Publik bisa melihat
  },
  fields: [
    {
      name: 'author',
      type: 'text',
      required: true,
    },
    {
      name: 'bio',
      type: 'textarea'
    },
    {
      name: 'language',
      type: 'select',
      defaultValue: 'id', // Menjadikan 'Indonesian' sebagai pilihan default
      options: [
        { label: 'English', value: 'en' },
        { label: 'Indonesian', value: 'id' },
      ],
      required: true,
    },
  ],
};