import config from '@/payload.config'
import { getPayload, Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

let payload: Payload
let publishedProductID: number
let draftProductID: number
let inquiryID: number

const testKey = `cms-access-${Date.now()}`

describe('Nyukimali CMS public access', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })

    const [publishedProduct, draftProduct, inquiry] = await Promise.all([
      payload.create({
        collection: 'products',
        data: {
          _status: 'published',
          availability: 'enquire',
          name: `${testKey}-published`,
          summary: 'A public product used to verify published-only access.',
        },
        overrideAccess: true,
      }),
      payload.create({
        collection: 'products',
        data: {
          availability: 'enquire',
          name: `${testKey}-draft`,
          summary: 'A draft product that public visitors must not receive.',
        },
        draft: true,
        overrideAccess: true,
      }),
      payload.create({
        collection: 'inquiries',
        data: {
          email: 'visitor@example.com',
          interest: 'general',
          message: 'A private enquiry used to verify access controls.',
          name: testKey,
        },
        overrideAccess: true,
      }),
    ])

    publishedProductID = publishedProduct.id
    draftProductID = draftProduct.id
    inquiryID = inquiry.id
  })

  afterAll(async () => {
    await Promise.all([
      payload.delete({ collection: 'products', id: publishedProductID, overrideAccess: true }),
      payload.delete({ collection: 'products', id: draftProductID, overrideAccess: true }),
      payload.delete({ collection: 'inquiries', id: inquiryID, overrideAccess: true }),
    ])
  })

  it('returns only published products to a public reader', async () => {
    const products = await payload.find({
      collection: 'products',
      overrideAccess: false,
      pagination: false,
      where: { name: { contains: testKey } },
    })

    expect(products.docs.map((product) => product.id)).toEqual([publishedProductID])
  })

  it('rejects public attempts to read stored enquiries', async () => {
    await expect(payload.find({
      collection: 'inquiries',
      overrideAccess: false,
      pagination: false,
      where: { id: { equals: inquiryID } },
    })).rejects.toThrow('not allowed')
  })
})
