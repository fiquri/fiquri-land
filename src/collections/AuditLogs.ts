import { CollectionConfig } from 'payload';

export const AuditLogs: CollectionConfig = {
  slug: 'audit-logs',
  admin: {
    useAsTitle: 'collectionName',
    group: 'Admin Menu', // Semua koleksi dengan nama grup ini akan berkumpul di sini
    components: {
        edit: {
           beforeDocumentControls: [
            '/components/OpenDocumentButton',
          ],
        },
    },
  },
  
  // KUNCI: Mencegah user mengedit/menambah via Dashboard
  access: {
    create: () => false, // Tidak ada yang bisa insert manual
    update: () => false, // Tidak ada yang bisa update
    delete: () => false, // Tidak ada yang bisa hapus
    read: ({ req: { user } })  => user?.role === 'admin',
  },
  fields: [
    { name: 'action', type: 'text', required: true }, // 'create', 'update', 'delete'
    { name: 'collectionName', type: 'text', required: true },
    { name: 'documentId', type: 'text', required: true },
    { name: 'user', type: 'relationship', relationTo: 'users' },
    { name: 'changes', type: 'json' }, // Simpan apa yang berubah
  // ... di dalam fields koleksi AuditLogs
  ]
};