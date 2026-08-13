import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import { getSiteContent } from '@/site/getSiteContent'

export async function Footer() {
  const site = await getSiteContent()

  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div>
          <Link aria-label="Nyukimali home" className="wordmark wordmark--light" href="/">
            <span className="wordmark__mark" aria-hidden="true" />
            <span>Nyukimali</span>
          </Link>
          <p className="site-footer__statement">
            Honey, habitat and a slower way to experience Central Tanzania.
          </p>
        </div>
        <div className="footer-links">
          <a href={`mailto:${site.contact.infoEmail}`}><Mail size={16} /> {site.contact.infoEmail}</a>
          <a href={`tel:${site.contact.phone.replace(/\s/g, '')}`}><Phone size={16} /> {site.contact.phone}</a>
          <Link href="/experiences"><MapPin size={16} /> Doroto Village, Singida</Link>
        </div>
      </div>
      <div className="site-footer__bottom">
        <p>© {new Date().getFullYear()} Nyukimali Honey &amp; Apiaries.</p>
        <Link href="/contact">Start an enquiry <ArrowUpRight size={15} /></Link>
      </div>
    </footer>
  )
}
