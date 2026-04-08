import path from 'path'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'

import { Users } from './collections/Users'
import { Pieces } from './collections/Pieces'
import { Media } from './collections/Media'
import { FAQs } from './collections/FAQs'
import { Orders } from './collections/Orders'

import { Homepage } from './globals/Homepage'
import { SiteSettings } from './globals/SiteSettings'

const payloadSecret = process.env.PAYLOAD_SECRET

if (!payloadSecret) {
  throw new Error('PAYLOAD_SECRET is required')
}

const databaseURL = process.env.DATABASE_URL || 'file:./payload.db'

export default buildConfig({
  secret: payloadSecret,
  admin: {
    user: 'users',
    meta: {
      titleSuffix: '— Sol De Coral',
      description: 'Panel administrativo de Sol De Coral',
      icons: [{ url: '/logo-soldecoral.png', type: 'image/png' }],
      openGraph: {
        title: 'Sol De Coral — Admin',
        description: 'Panel administrativo de Sol De Coral · Piezas artesanales inspiradas en el mar',
      },
    },
    components: {
      graphics: {
        Logo: './app/(payload)/components/Logo#default',
        Icon: './app/(payload)/components/Icon#default',
      },
      beforeLogin: ['./app/(payload)/components/BeforeLogin#default'],
    },
  },
  collections: [Users, Pieces, Media, FAQs, Orders],
  globals: [Homepage, SiteSettings],
  db: sqliteAdapter({
    client: {
      url: databaseURL,
    },
  }),
  typescript: {
    outputFile: path.resolve(process.cwd(), 'payload-types.ts'),
  },
  upload: {
    limits: {
      fileSize: 10000000, // 10MB
    },
  },
})
