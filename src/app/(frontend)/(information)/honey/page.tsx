import type { Metadata } from 'next'

import { InformationPage } from '../_components/InformationPage'

export const metadata: Metadata = {
  title: 'Honey',
  description: 'Natural honey from Doroto Village, shaped by Central Tanzania’s varied natural forage.',
}

export default function HoneyPage() {
  return (
    <InformationPage
      ctaLabel="Ask about honey"
      ctaPath="/contact"
      description="Our honey is harvested with patience and respect for the colony, carrying the character of Central Tanzania’s varied natural forage."
      details={[
        {
          title: 'Natural character',
          text: 'Season, flowering and place all shape every harvest. We value that variation rather than trying to standardise it away.',
        },
        {
          title: 'Available by enquiry',
          text: 'Our launch collection is intentionally focused. Ask us about current availability, sizes and local delivery.',
        },
        {
          title: 'Careful harvesting',
          text: 'Healthy colonies and a healthy habitat come first. The work is guided by patient, bee-friendly practice.',
        },
      ]}
      eyebrow="Pure natural honey"
      imageAlt="Nyukimali natural honey from the supplied client photo library"
      imagePath="/images/DSC02700.JPG"
      title="Honey with a home."
    />
  )
}
