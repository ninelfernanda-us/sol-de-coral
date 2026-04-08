import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  fields: [
    { name: 'brandName', type: 'text' },
    { name: 'instagram', type: 'text' },
    { name: 'email', type: 'email' },
  ],
}
