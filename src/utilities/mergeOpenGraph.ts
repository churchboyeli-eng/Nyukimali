import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description: 'Natural honey, conservation and enquiry-led experiences from Doroto Village, Singida, Tanzania.',
  images: [
    {
      url: `${getServerSideURL()}/images/DSC02990.JPG`,
    },
  ],
  siteName: 'Nyukimali Honey & Apiaries',
  title: 'Nyukimali Honey & Apiaries',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
