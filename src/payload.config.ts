// storage-adapter-import-placeholder
import { postgresAdapter } from '@payloadcms/db-postgres'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Hero } from './collections/Hero';
import { About } from './collections/About';
import { Experiences } from './collections/Experiences';
import { Users } from './collections/Users';
import { Media } from './collections/Media';
import { Site } from './collections/Site';
import { AuditLogs } from './collections/AuditLogs';




import { Settings } from './globals/Settings';


const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  globals: [Settings],
  collections: [Users, Media, Hero, About,Experiences, Site, AuditLogs],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
  endpoints: [
    {
      path: '/welcome', // Payload akan otomatis membuat endpoint /api/welcome
      method: 'get',
      handler: async (req) => {
         // Logika Anda di sini
         return Response.json({ message: 'Berhasil' });
      },
    },
  ],
})
