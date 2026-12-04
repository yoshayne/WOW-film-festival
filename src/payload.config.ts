import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Guests } from './collections/Guests'
import { Events } from './collections/Events'
import { Sponsors } from './collections/Sponsors'
import { Passes } from './collections/Passes'
import { ContactMessages } from './collections/ContactMessages'
import { HomePage } from './globals/HomePage'
import { SiteSettings } from './globals/SiteSettings'
import { removeTheatreDefaults, seedDefaults } from './seed/defaults'

const dirname = path.dirname(fileURLToPath(import.meta.url))

// Images go to the Railway Bucket when its variables are set; otherwise to ./media (local dev).
const bucketEndpoint = process.env.BUCKET_URL || process.env.BUCKET_ENDPOINT
const bucketRegion = process.env.BUCKET_REGION || process.env.BUCKET__REGION || 'auto'
const useBucket = Boolean(process.env.BUCKET_NAME && bucketEndpoint)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || undefined,
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' – WSO Admin' },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Pages, Events, Passes, Guests, Sponsors, ContactMessages, Media, Users],
  globals: [HomePage, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  onInit: async (payload) => {
    await seedDefaults(payload)
    await removeTheatreDefaults(payload)
  },
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL },
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  plugins: [
    s3Storage({
      enabled: useBucket,
      collections: { media: true },
      bucket: process.env.BUCKET_NAME || '',
      config: {
        endpoint: bucketEndpoint,
        region: bucketRegion,
        forcePathStyle: true,
        credentials: {
          accessKeyId: process.env.BUCKET_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.BUCKET_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  ],
})
