export type ProductCard = {
  availability: string
  imageUrl?: string
  name: string
  summary: string
}

export type ExperienceCard = {
  availability: string
  imageUrl?: string
  name: string
  summary: string
}

export type SiteContent = {
  contact: {
    infoEmail: string
    phone: string
    salesEmail: string
    whatsAppNumber: string
  }
  experiences: ExperienceCard[]
  hero: {
    description: string
    eyebrow: string
    title: string
  }
  products: ProductCard[]
}

export const fallbackSiteContent: SiteContent = {
  hero: {
    eyebrow: 'Doroto Village · Singida, Tanzania',
    title: 'Honey that honours the habitat it comes from.',
    description:
      'Nyukimali brings together careful beekeeping, natural honey and a living commitment to the Itigi Thicket.',
  },
  contact: {
    infoEmail: 'info@nyukimali.org',
    salesEmail: 'sales@nyukimali.org',
    phone: '+255 713 772 609',
    whatsAppNumber: '255713772609',
  },
  products: [
    {
      name: 'Pure Natural Honey',
      summary:
        'Carefully harvested honey with the character of Central Tanzania’s diverse natural forage.',
      availability: 'Available by enquiry',
      imageUrl: '/images/DSC02700.JPG',
    },
  ],
  experiences: [
    {
      name: 'Apiary discovery',
      summary: 'Learn how thoughtful beekeeping and healthy landscapes support one another.',
      availability: 'Plan by enquiry',
    },
    {
      name: 'Itigi Thicket walks',
      summary: 'A slower way to encounter the rare thicket landscape around Doroto Village.',
      availability: 'Plan by enquiry',
    },
    {
      name: 'Nature stays',
      summary: 'Ask about a restorative rural escape shaped around place, season and community.',
      availability: 'Interest list',
    },
  ],
}
