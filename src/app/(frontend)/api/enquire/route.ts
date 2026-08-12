import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { buildEnquiryEmailHTML, parseWebsiteEnquiry } from '@/site/enquiry'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  let body: unknown

  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const enquiry = parseWebsiteEnquiry(body)

  if (enquiry === 'ignored') return Response.json({ ok: true })

  if (!enquiry) {
    return Response.json({ error: 'Please complete the required fields.' }, { status: 400 })
  }

  const emailPayload = {
    from: process.env.ENQUIRY_FROM_EMAIL,
    to: [enquiry.recipient],
    reply_to: enquiry.email,
    subject: `[Nyukimali] ${enquiry.interest} enquiry from ${enquiry.name}`,
    html: buildEnquiryEmailHTML(enquiry),
  }

  try {
    const payload = await getPayload({ config: configPromise })
    await payload.create({
      collection: 'inquiries',
      data: {
        email: enquiry.email,
        groupSize: enquiry.groupSize,
        interest: enquiry.interest,
        message: enquiry.message,
        name: enquiry.name,
        phone: enquiry.phone,
        preferredDate: enquiry.preferredDate,
      },
      overrideAccess: true,
    })
  } catch {
    // Delivery may still proceed when the CMS database is temporarily unavailable.
  }

  if (!process.env.RESEND_API_KEY || !process.env.ENQUIRY_FROM_EMAIL) {
    return Response.json({ error: 'Email service is not configured.' }, { status: 503 })
  }

  const emailResponse = await fetch('https://api.resend.com/emails', {
    body: JSON.stringify(emailPayload),
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    method: 'POST',
  })

  if (!emailResponse.ok) {
    return Response.json({ error: 'Unable to deliver the enquiry.' }, { status: 502 })
  }

  return Response.json({ ok: true })
}
