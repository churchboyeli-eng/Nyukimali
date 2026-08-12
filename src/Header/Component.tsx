import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export async function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link aria-label="Nyukimali home" className="wordmark" href="/">
          <span className="wordmark__mark" aria-hidden="true" />
          <span>Nyukimali</span>
        </Link>
        <nav aria-label="Primary navigation" className="site-nav">
          <Link href="/#honey">Honey</Link>
          <Link href="/#experiences">Experiences</Link>
          <Link href="/#conservation">Conservation</Link>
          <Link href="/#our-story">Our story</Link>
        </nav>
        <Link className="header-enquire" href="/#enquire">
          Enquire <ArrowUpRight size={16} />
        </Link>
      </div>
    </header>
  )
}
