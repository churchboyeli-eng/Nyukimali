import type { Media } from '@/payload-types'

export const image2: Omit<Media, 'createdAt' | 'id' | 'updatedAt'> = {
  alt: 'Nyukimali beekeeping training in the field',
  sourceDeclaration: 'nyukimali-supplied-library',
}
