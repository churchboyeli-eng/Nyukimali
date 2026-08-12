import type { Media } from '@/payload-types'

export const image1: Omit<Media, 'createdAt' | 'id' | 'updatedAt'> = {
  alt: 'A Nyukimali beehive in the Itigi Thicket',
  sourceDeclaration: 'nyukimali-supplied-library',
}
