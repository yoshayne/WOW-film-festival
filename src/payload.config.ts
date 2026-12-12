import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import sharp from 'sharp'
import { DeleteObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Guests } from './collections/Guests'
import { Events } from './collections/Events'
import { Sponsors } from './collections/Sponsors'
import { Passes } from './collections/Passes'
import { ContactMessages } from './collections/ContactMessages'
import { MonologueEntries } from './collections/MonologueEntries'
import { SubmissionSignups } from './collections/SubmissionSignups'
import { HomePage } from './globals/HomePage'
import { SiteSettings } from './globals/SiteSettings'
import { removeTheatreDefaults, seedDefaults, updateTeamList, addMonologueSlamCard, linkMonologueSignup, replaceDirectoryCard, linkFilmSubmissions, upgradeTeamToPhotoGrid, seedFunctionalPages, addPosters, addSponsorLogos, reorderTeam } from './seed/defaults'

const dirname = path.dirname(fileURLToPath(import.meta.url))

// Images go to the Railway Bucket when its variables are set; otherwise to ./media (local dev).
const bucketEndpoint = process.env.BUCKET_URL || process.env.BUCKET_ENDPOINT
const bucketRegion = process.env.BUCKET_REGION || process.env.BUCKET__REGION || 'auto'
const useBucket = Boolean(process.env.BUCKET_NAME && bucketEndpoint)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || undefined,
  // Allow the admin and forms to work from every address the site is served on.
  csrf: [
    process.env.NEXT_PUBLIC_SERVER_URL || '',
    'https://wsofestival.com',
    'https://www.wsofestival.com',
    'https://wso-film-festival-production.up.railway.app',
  ].filter(Boolean),
  cors: [
    process.env.NEXT_PUBLIC_SERVER_URL || '',
    'https://wsofestival.com',
    'https://www.wsofestival.com',
    'https://wso-film-festival-production.up.railway.app',
  ].filter(Boolean),
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' – WSO Admin' },
    importMap: { baseDir: path.resolve(dirname) },
    components: {
      providers: ['/components/admin/HelpProvider#HelpProvider'],
      afterNavLinks: ['/components/admin/HelpNavLink#HelpNavLink'],
      beforeDashboard: ['/components/admin/DashboardWelcome#DashboardWelcome'],
      views: { help: { Component: '/components/admin/HelpView#HelpView', path: '/help' } },
    },
  },
  collections: [Pages, Events, Passes, Guests, Sponsors, ContactMessages, MonologueEntries, SubmissionSignups, Media, Users],
  globals: [HomePage, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  endpoints: [
    {
      // Staff-only: open /api/storage-check while signed in to see whether image uploads can reach the bucket, and the exact error if not.
      path: '/storage-check',
      method: 'get',
      handler: async (req) => {
        if (!req.user) return Response.json({ error: 'Sign in to the admin first.' }, { status: 401 })
        const info = {
          bucketEnabled: useBucket,
          bucket: process.env.BUCKET_NAME || null,
          endpoint: bucketEndpoint || null,
          region: bucketRegion,
          accessKeyIdSet: Boolean(process.env.BUCKET_ACCESS_KEY_ID),
          secretAccessKeySet: Boolean(process.env.BUCKET_SECRET_ACCESS_KEY),
        }
        if (!useBucket) return Response.json({ ...info, result: 'Bucket not enabled: BUCKET_NAME and BUCKET_URL must both be set. Images are being saved to local disk, which Railway wipes on every deploy.' })
        try {
          const client = new S3Client({
            endpoint: bucketEndpoint,
            region: bucketRegion,
            forcePathStyle: true,
            credentials: { accessKeyId: process.env.BUCKET_ACCESS_KEY_ID || '', secretAccessKey: process.env.BUCKET_SECRET_ACCESS_KEY || '' },
          })
          await client.send(new PutObjectCommand({ Bucket: process.env.BUCKET_NAME, Key: '_storage-check.txt', Body: 'ok' }))
          await client.send(new DeleteObjectCommand({ Bucket: process.env.BUCKET_NAME, Key: '_storage-check.txt' }))
          return Response.json({ ...info, result: 'OK: the bucket accepted a test file.' })
        } catch (err: any) {
          req.payload.logger.error({ err }, 'Storage check failed')
          return Response.json({ ...info, result: 'FAILED', errorName: err?.name, errorCode: err?.Code ?? err?.code, errorMessage: err?.message, httpStatus: err?.$metadata?.httpStatusCode }, { status: 500 })
        }
      },
    },
  ],
  onInit: async (payload) => {
    payload.logger.info(
      `Storage: bucket ${useBucket ? 'ENABLED' : 'NOT enabled (local disk)'} | name=${process.env.BUCKET_NAME || '-'} | endpoint=${bucketEndpoint || '-'} | region=${bucketRegion} | accessKey=${process.env.BUCKET_ACCESS_KEY_ID ? 'set' : 'MISSING'} | secret=${process.env.BUCKET_SECRET_ACCESS_KEY ? 'set' : 'MISSING'}`,
    )
    await seedDefaults(payload)
    await removeTheatreDefaults(payload)
    await updateTeamList(payload)
    await addMonologueSlamCard(payload)
    await linkMonologueSignup(payload)
    await replaceDirectoryCard(payload)
    await linkFilmSubmissions(payload)
    await upgradeTeamToPhotoGrid(payload)
    await seedFunctionalPages(payload)
    await addPosters(payload)
    await addSponsorLogos(payload)
    await reorderTeam(payload)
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
