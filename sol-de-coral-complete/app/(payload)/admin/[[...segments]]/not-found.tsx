import { NotFoundPage } from '@payloadcms/next/views'

import config from '../../../../payload.config'
import { importMap } from '../importMap'

type Props = {
  params?: Promise<{
    segments?: string[]
  }>
}

async function normalizeParams(paramsPromise?: Props['params']) {
  const params = await paramsPromise

  return {
    segments: params?.segments,
  } as { segments: string[] }
}

export default async function PayloadAdminNotFound({ params }: Props) {
  return NotFoundPage({
    config: Promise.resolve(config),
    importMap,
    params: Promise.resolve(await normalizeParams(params)),
    searchParams: Promise.resolve({}),
  })
}
