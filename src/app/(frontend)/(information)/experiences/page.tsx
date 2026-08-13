import type { Metadata } from 'next'

import { InformationPage } from '../_components/InformationPage'

export const metadata: Metadata = {
  title: 'Experiences',
  description: 'Plan a thoughtful visit to Nyukimali in Doroto Village, Singida.',
}

export default function ExperiencesPage() {
  return (
    <InformationPage
      ctaLabel="Plan a visit"
      ctaPath="/contact"
      description="Visits are arranged by enquiry so that every group can be welcomed thoughtfully, with attention to the season, the landscape and local community."
      details={[
        {
          title: 'Apiary discovery',
          text: 'Learn how careful beekeeping and a healthy landscape support one another through a close, considered introduction to the apiary.',
        },
        {
          title: 'Itigi Thicket walks',
          text: 'Slow down in the rare thicket landscape around Doroto Village and encounter the place that gives Nyukimali its character.',
        },
        {
          title: 'Nature stays',
          text: 'Join the interest list for restorative rural stays shaped around place, season and community.',
        },
      ]}
      eyebrow="Come closer"
      imageAlt="Nyukimali beekeeping training in the field"
      imagePath="/images/DSC07424.JPG"
      title="A slower way to experience place."
    />
  )
}
