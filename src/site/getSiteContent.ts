import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import { fallbackSiteContent, type ExperienceCard, type ProductCard, type SiteContent } from './content'

type ImageValue = {
  url?: string | null
}

const imageURL = (value: unknown): string | undefined => {
  if (value && typeof value === 'object' && 'url' in value) {
    const url = (value as ImageValue).url
    return url || undefined
  }

  return undefined
}

const displayAvailability = (availability: string | null | undefined) => {
  const labels: Record<string, string> = {
    enquire: 'Available by enquiry',
    'coming-soon': 'Coming soon',
    'interest-list': 'Interest list',
    unavailable: 'Temporarily unavailable',
  }

  return labels[availability || ''] || 'Available by enquiry'
}

/**
 * The public site remains useful before a database is connected. As soon as
 * Payload has records, editorial changes replace these launch defaults.
 */
export const getSiteContent = cache(async function getSiteContent(): Promise<SiteContent> {
  if (process.env.PAYLOAD_PUBLIC_CONTENT !== 'true') return fallbackSiteContent

  try {
    const payload = await getPayload({ config: configPromise })
    const [settings, products, experiences] = await Promise.all([
      payload.findGlobal({ slug: 'site-settings' }),
      payload.find({
        collection: 'products',
        depth: 1,
        limit: 6,
        pagination: false,
        sort: '-updatedAt',
        where: {
          and: [
            { _status: { equals: 'published' } },
            { featured: { equals: true } },
          ],
        },
      }),
      payload.find({
        collection: 'experiences',
        depth: 1,
        limit: 6,
        pagination: false,
        sort: '-updatedAt',
        where: { _status: { equals: 'published' } },
      }),
    ])

    const productCards: ProductCard[] = products.docs.map((product) => ({
      name: product.name,
      summary: product.summary,
      availability: displayAvailability(product.availability),
      imageUrl: imageURL(product.image),
    }))

    const experienceCards: ExperienceCard[] = experiences.docs.map((experience) => ({
      name: experience.name,
      summary: experience.summary,
      availability: displayAvailability(experience.availability),
      imageUrl: imageURL(experience.image),
    }))

    return {
      hero: {
        eyebrow: settings.hero?.eyebrow || fallbackSiteContent.hero.eyebrow,
        title: settings.hero?.title || fallbackSiteContent.hero.title,
        description: settings.hero?.description || fallbackSiteContent.hero.description,
      },
      contact: {
        infoEmail: settings.contact?.infoEmail || fallbackSiteContent.contact.infoEmail,
        salesEmail: settings.contact?.salesEmail || fallbackSiteContent.contact.salesEmail,
        phone: settings.contact?.phone || fallbackSiteContent.contact.phone,
        whatsAppNumber: settings.contact?.whatsAppNumber || fallbackSiteContent.contact.whatsAppNumber,
      },
      products: productCards.length ? productCards : fallbackSiteContent.products,
      experiences: experienceCards.length ? experienceCards : fallbackSiteContent.experiences,
    }
  } catch {
    return fallbackSiteContent
  }
})
