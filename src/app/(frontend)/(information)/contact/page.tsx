import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { EnquiryForm } from '@/components/EnquiryForm'
import { getSiteContent } from '@/site/getSiteContent'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Ask Nyukimali about honey, visits, partnerships or a future stay in Doroto Village, Singida.',
}

export default async function ContactPage() {
  const site = await getSiteContent()
  const whatsAppURL = `https://wa.me/${site.contact.whatsAppNumber}?text=${encodeURIComponent('Hello Nyukimali, I would like to make an enquiry.')}`

  return (
    <div className="contact-page">
      <section className="contact-page__intro shell">
        <p className="hero__eyebrow"><span /> Start a conversation</p>
        <h1>Tell us what brings you to Nyukimali.</h1>
        <p>
          Ask about honey orders, visits, partnerships or a future stay. We will respond with the right next step for the season and your plans.
        </p>
      </section>

      <section className="enquire section shell">
        <div className="enquire__lead">
          <p className="section-kicker">Contact details</p>
          <h2>We would be pleased to hear from you.</h2>
          <div className="contact-options">
            <a href={`mailto:${site.contact.salesEmail}`}><Mail size={17} /> {site.contact.salesEmail}</a>
            <a href={`tel:${site.contact.phone.replace(/\s/g, '')}`}><Phone size={17} /> {site.contact.phone}</a>
            <a href={whatsAppURL} rel="noreferrer" target="_blank"><MessageCircle size={17} /> WhatsApp</a>
            <Link href="/experiences"><MapPin size={17} /> Doroto Village, Singida Region</Link>
          </div>
        </div>
        <EnquiryForm whatsAppNumber={site.contact.whatsAppNumber} />
      </section>
    </div>
  )
}
