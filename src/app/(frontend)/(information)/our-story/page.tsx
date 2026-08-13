import type { Metadata } from 'next'

import { InformationPage } from '../_components/InformationPage'

export const metadata: Metadata = {
  title: 'Our Story',
  description: 'The story of Nyukimali Honey & Apiaries in Doroto Village, Singida.',
}

export default function OurStoryPage() {
  return (
    <InformationPage
      ctaLabel="Discover our honey"
      ctaPath="/honey"
      description="Nyukimali Honey & Apiaries brings together natural honey, careful beekeeping and a long view of the landscape that makes both possible."
      details={[
        {
          title: 'Rooted in Doroto Village',
          text: 'Nyukimali begins in Singida, Tanzania, with a commitment to make the surrounding landscape part of every decision.',
        },
        {
          title: 'A honey enterprise with care',
          text: 'We are building a natural honey enterprise that values bees, people, place and the long-term health of the thicket.',
        },
        {
          title: 'Shared with purpose',
          text: 'Honey, visits and future stays offer practical ways to connect with and support a remarkable rural landscape.',
        },
      ]}
      eyebrow="Doroto Village · Singida, Tanzania"
      imageAlt="A Nyukimali beehive in the Itigi Thicket"
      imagePath="/images/DSC02990.JPG"
      title="Rooted in habitat. Gathered with care."
    />
  )
}
