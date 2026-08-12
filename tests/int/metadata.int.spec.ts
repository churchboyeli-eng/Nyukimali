import { describe, expect, it } from 'vitest'

import { generateMeta } from '@/utilities/generateMeta'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

describe('Nyukimali metadata defaults', () => {
  it('uses the supplied apiary photograph rather than the Payload template image', () => {
    const openGraph = mergeOpenGraph()
    const image = Array.isArray(openGraph?.images) ? openGraph.images[0] : undefined

    expect(image).toMatchObject({ url: expect.stringContaining('/images/DSC02990.JPG') })
    expect(openGraph).toMatchObject({ siteName: 'Nyukimali Honey & Apiaries' })
  })

  it('keeps document metadata within the Nyukimali identity', async () => {
    const metadata = await generateMeta({
      doc: { meta: { title: 'Our story' }, slug: 'our-story' },
    })

    expect(metadata.title).toBe('Our story | Nyukimali')
  })
})
