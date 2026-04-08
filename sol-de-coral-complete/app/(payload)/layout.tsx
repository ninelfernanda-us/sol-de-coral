import type { ServerFunctionClient } from 'payload'

import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts'

import '@payloadcms/next/css'
import './custom.scss'

import config from '../../payload.config'
import { importMap } from './admin/importMap'

export { metadata } from '@payloadcms/next/layouts'

const serverFunction: ServerFunctionClient = async function (args) {
  'use server'

  return handleServerFunctions({
    ...args,
    config,
    importMap,
  })
}

export default function PayloadLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return RootLayout({
    children,
    config: Promise.resolve(config),
    htmlProps: {
      suppressHydrationWarning: true,
    },
    importMap,
    serverFunction,
  })
}
