import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  create: vi.fn(),
  getPayload: vi.fn(),
}))

vi.mock('payload', () => ({
  getPayload: mocks.getPayload,
}))

vi.mock('@payload-config', () => ({ default: {} }))

import { POST } from '@/app/(frontend)/api/enquire/route'

const validSubmission = {
  email: 'visitor@example.com',
  interest: 'products',
  message: 'Please tell me about current honey availability.',
  name: 'Asha Mrema',
  privacyAccepted: true,
}

describe('website enquiry endpoint', () => {
  beforeEach(() => {
    mocks.create.mockReset().mockResolvedValue({})
    mocks.getPayload.mockReset().mockResolvedValue({ create: mocks.create })
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('stores an enquiry privately before reporting an unconfigured email service', async () => {
    vi.stubEnv('RESEND_API_KEY', '')
    vi.stubEnv('ENQUIRY_FROM_EMAIL', '')

    const response = await POST(new Request('https://nyukimali.org/api/enquire', {
      body: JSON.stringify(validSubmission),
      headers: { 'content-type': 'application/json' },
      method: 'POST',
    }))

    expect(response.status).toBe(503)
    expect(mocks.create).toHaveBeenCalledWith(expect.objectContaining({
      collection: 'inquiries',
      data: expect.objectContaining({ interest: 'products' }),
      overrideAccess: true,
    }))
  })

  it('does not persist invalid submissions', async () => {
    const response = await POST(new Request('https://nyukimali.org/api/enquire', {
      body: JSON.stringify({ ...validSubmission, privacyAccepted: false }),
      headers: { 'content-type': 'application/json' },
      method: 'POST',
    }))

    expect(response.status).toBe(400)
    expect(mocks.create).not.toHaveBeenCalled()
  })
})
