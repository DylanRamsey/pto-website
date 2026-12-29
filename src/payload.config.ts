import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { uploadthingStorage } from '@payloadcms/storage-uploadthing'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { Users } from './collections/Users'
import { Media } from './collections/Media'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Without this, Payload's upload afterRead hook can't tell an already-
// external URL (e.g. UploadThing's https://utfs.io/f/...) apart from a
// relative one — it checks `url.startsWith(serverURL || '')`, and every
// string "starts with" an empty string, so an unset serverURL silently
// forces every media url back to a local /api/media/file/... path on
// every single read, no matter what's actually stored.
const serverURL =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')

// Every domain the admin UI may be opened from. Payload only trusts
// `serverURL` for CSRF-protected (state-changing) requests by default.
// Since the admin UI gets used from whichever domain currently resolves —
// the vercel.app one while the custom domain's DNS is still connecting —
// every one of those needs to be listed here too, or edits get silently
// rejected as a CSRF mismatch (surfaces in the UI as a generic "no
// permission" error).
//
// TODO(launch): add the real domains once the PTO picks one, e.g.
//   'https://<domain>', 'https://www.<domain>', 'https://staging.<domain>',
//   and the project's 'https://<project>.vercel.app'.
const trustedOrigins = Array.from(
  new Set([
    serverURL,
    ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
  ]),
)

export default buildConfig({
  serverURL,
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' · Fruitville PTO',
    },
  },
  collections: [
    // Admin
    Users,
    Media,
  ],
  globals: [],
  editor: lexicalEditor(),
  // No mobile app here (unlike Sarasota Plus), so CORS only needs the
  // site's own domains.
  cors: trustedOrigins,
  csrf: trustedOrigins,
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      // DATABASE_URL is what `neon init` and Vercel's Neon integration
      // write; DATABASE_URI is the Payload/Sarasota Plus name. Either works.
      connectionString: process.env.DATABASE_URI || process.env.DATABASE_URL || '',
    },
    // Dev auto-pushes schema changes; production only ever changes through
    // committed migrations in src/migrations (run by `vercel-build`). Every
    // select-option change needs a migration too: Postgres stores selects as
    // enums (Sarasota Plus needed one-off ALTER TYPE scripts for this).
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  plugins: [
    uploadthingStorage({
      collections: {
        // Without disablePayloadAccessControl, the plugin's own URL
        // generator (which builds the real https://utfs.io/f/... link)
        // never actually runs on read OR write — Payload silently falls
        // back to its own "local file" URL builder every time, storing
        // a broken /api/media/file/... path for every new upload.
        media: { disablePayloadAccessControl: true },
      },
      options: {
        token: process.env.UPLOADTHING_TOKEN || '',
        acl: 'public-read',
      },
    }),
  ],
})
