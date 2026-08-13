import type { Metadata } from 'next'

import { InformationPage } from '../_components/InformationPage'

export const metadata: Metadata = {
  title: 'Conservation',
  description: 'Nyukimali’s approach to careful beekeeping, local knowledge and the Itigi Thicket.',
}

export default function ConservationPage() {
  return (
    <InformationPage
      ctaLabel="Explore the experiences"
      ctaPath="/experiences"
      description="The Itigi Thicket is not a backdrop. It is the living system that supports natural forage, biodiversity and Nyukimali’s work."
      details={[
        {
          title: 'Habitat first',
          text: 'The conditions that make exceptional honey possible are worth protecting: diverse forage, thriving colonies and a living thicket.',
        },
        {
          title: 'Local knowledge',
          text: 'Nyukimali is rooted in Doroto Village and shaped by respect for the people who know this landscape closely.',
        },
        {
          title: 'Conservation in practice',
          text: 'Bee-friendly harvesting, patient visits and a community-minded enterprise make habitat care part of the value created.',
        },
      ]}
      eyebrow="Conservation is the foundation"
      imageAlt="Nyukimali beekeeping training in the field"
      imagePath="/images/DSC07424.JPG"
      title="The habitat is part of the work."
    />
  )
}
