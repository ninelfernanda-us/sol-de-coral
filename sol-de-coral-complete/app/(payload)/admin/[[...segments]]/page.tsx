import { RootPage, generatePageMetadata } from '@payloadcms/next/views'

import config from '../../../../payload.config'
import { importMap } from '../importMap'

type PageArgs = {
  params: Promise<{ segments?: string[] }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

const normalizeSearchParams = async (
  searchParamsPromise: PageArgs['searchParams'],
): Promise<Record<string, string | string[]>> => {
  const searchParams = await searchParamsPromise

  return Object.fromEntries(
    Object.entries(searchParams).filter(([, value]) => value !== undefined),
  ) as Record<string, string | string[]>
}

const normalizeParams = async (paramsPromise: PageArgs['params']) => {
  const params = await paramsPromise

  return {
    segments: params.segments,
  } as { segments: string[] }
}

export async function generateMetadata({ params, searchParams }: PageArgs) {
  return generatePageMetadata({
    config: Promise.resolve(config),
    params: Promise.resolve(await normalizeParams(params)),
    searchParams: Promise.resolve(await normalizeSearchParams(searchParams)),
  })
}

export default async function PayloadAdminPage({ params, searchParams }: PageArgs) {
  return RootPage({
    config: Promise.resolve(config),
    importMap,
    params: Promise.resolve(await normalizeParams(params)),
    searchParams: Promise.resolve(await normalizeSearchParams(searchParams)),
  })
}
