import { describe, expect, it } from 'vitest'

import { buildEnquiryEmailHTML, parseWebsiteEnquiry } from '@/site/enquiry'

const validSubmission = {
  email: 'visitor@example.com',
  interest: 'products',
  message: 'Please tell me about current honey availability.',
  name: 'Asha Mrema',
  phone: '+255 713 772 609',
  privacyAccepted: true,
}

describe('website enquiry contract', () => {
  it.each([
    ['products', 'sales@nyukimali.org'],
    ['visit', 'info@nyukimali.org'],
    ['partnership', 'info@nyukimali.org'],
    ['general', 'info@nyukimali.org'],
  ])('routes %s enquiries to %s', (interest, recipient) => {
    const enquiry = parseWebsiteEnquiry({ ...validSubmission, interest })

    expect(enquiry).toMatchObject({ interest, recipient })
  })

  it('rejects malformed, incomplete, or unacknowledged submissions', () => {
    expect(parseWebsiteEnquiry(null)).toBeNull()
    expect(parseWebsiteEnquiry({ ...validSubmission, interest: 'booking' })).toBeNull()
    expect(parseWebsiteEnquiry({ ...validSubmission, message: '' })).toBeNull()
    expect(parseWebsiteEnquiry({ ...validSubmission, privacyAccepted: false })).toBeNull()
    expect(parseWebsiteEnquiry({ ...validSubmission, groupSize: 'zero' })).toBeNull()
  })

  it('safely ignores honeypot submissions', () => {
    expect(parseWebsiteEnquiry({ ...validSubmission, website: 'https://spam.example' })).toBe('ignored')
  })

  it('escapes submitted text before building email HTML', () => {
    const enquiry = parseWebsiteEnquiry({
      ...validSubmission,
      message: '<script>alert("unsafe")</script>',
    })

    if (!enquiry || enquiry === 'ignored') throw new Error('Expected a valid enquiry')

    const html = buildEnquiryEmailHTML(enquiry)
    expect(html).toContain('&lt;script&gt;alert(&quot;unsafe&quot;)&lt;/script&gt;')
    expect(html).not.toContain('<script>')
  })
})
