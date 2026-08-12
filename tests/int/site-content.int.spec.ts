import { afterEach, describe, expect, it, vi } from 'vitest'

import { fallbackSiteContent } from '@/site/content'
import { getSiteContent } from '@/site/getSiteContent'

describe('public site-content fallback', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('keeps approved launch content available while CMS public content is disabled', async () => {
    vi.stubEnv('PAYLOAD_PUBLIC_CONTENT', 'false')

    await expect(getSiteContent()).resolves.toEqual(fallbackSiteContent)
  })
})
