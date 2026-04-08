import type { GlobalConfig } from 'payload'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  fields: [
    { name: 'heroTitle', type: 'text' },
    { name: 'heroText', type: 'textarea' },
    { name: 'essenceText', type: 'textarea' },
  ],
}
