export const enquiryInterests = ['products', 'visit', 'partnership', 'general'] as const

export type EnquiryInterest = (typeof enquiryInterests)[number]

export type WebsiteEnquiry = {
  email: string
  groupSize?: number
  interest: EnquiryInterest
  message: string
  name: string
  phone: string
  preferredDate?: string
  recipient: string
}

const recipients: Record<EnquiryInterest, string> = {
  general: 'info@nyukimali.org',
  partnership: 'info@nyukimali.org',
  products: 'sales@nyukimali.org',
  visit: 'info@nyukimali.org',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const datePattern = /^\d{4}-\d{2}-\d{2}$/

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value)

const safeText = (value: unknown, maxLength: number) =>
  typeof value === 'string' ? value.trim().slice(0, maxLength) : ''

const parseGroupSize = (value: unknown): number | undefined | null => {
  if (value === undefined || value === null || value === '') return undefined

  const parsed = typeof value === 'number' ? value : Number(safeText(value, 10))
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null
}

/**
 * Normalizes the only fields accepted from the public enquiry form. A populated
 * honeypot is intentionally accepted as a no-op to avoid helping automated
 * submitters tune their requests.
 */
export function parseWebsiteEnquiry(body: unknown): WebsiteEnquiry | 'ignored' | null {
  if (!isRecord(body)) return null

  if (safeText(body.website, 120)) return 'ignored'

  const interestValue = safeText(body.interest, 30)
  const interest = enquiryInterests.find((value) => value === interestValue)
  const name = safeText(body.name, 120)
  const email = safeText(body.email, 180)
  const message = safeText(body.message, 3000)
  const phone = safeText(body.phone, 60)
  const preferredDate = safeText(body.preferredDate, 10)
  const groupSize = parseGroupSize(body.groupSize)

  if (
    !interest ||
    !name ||
    !emailPattern.test(email) ||
    !message ||
    body.privacyAccepted !== true ||
    groupSize === null ||
    (preferredDate && !datePattern.test(preferredDate))
  ) {
    return null
  }

  return {
    email,
    groupSize,
    interest,
    message,
    name,
    phone,
    preferredDate: preferredDate || undefined,
    recipient: recipients[interest],
  }
}

const escapeHTML = (value: string) =>
  value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;',
    }

    return entities[character]
  })

export function buildEnquiryEmailHTML(enquiry: WebsiteEnquiry) {
  return `<h2>New website enquiry</h2><p><strong>Interest:</strong> ${escapeHTML(enquiry.interest)}</p><p><strong>Name:</strong> ${escapeHTML(enquiry.name)}</p><p><strong>Email:</strong> ${escapeHTML(enquiry.email)}</p><p><strong>Phone:</strong> ${escapeHTML(enquiry.phone || 'Not provided')}</p><p><strong>Preferred date:</strong> ${escapeHTML(enquiry.preferredDate || 'Not provided')}</p><p><strong>Group size:</strong> ${enquiry.groupSize || 'Not provided'}</p><p><strong>Message:</strong><br>${escapeHTML(enquiry.message).replace(/\n/g, '<br>')}</p>`
}
