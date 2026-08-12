import type { Metadata } from 'next'

import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'

import './globals.css'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${GeistSans.variable} ${GeistMono.variable}`} lang="en">
      <head>
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL('https://nyukimali.org'),
  title: {
    default: 'Nyukimali Honey & Apiaries',
    template: '%s | Nyukimali',
  },
  description: 'Natural honey, conservation and eco-tourism from Doroto Village, Singida, Tanzania.',
  openGraph: {
    description: 'Natural honey, conservation and eco-tourism from Doroto Village, Singida, Tanzania.',
    images: [
      {
        alt: 'Nyukimali apiary in the Itigi Thicket',
        url: '/images/DSC02990.JPG',
      },
    ],
    siteName: 'Nyukimali Honey & Apiaries',
    title: 'Nyukimali Honey & Apiaries',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/DSC02990.JPG'],
  },
}
