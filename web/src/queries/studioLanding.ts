import { client } from '@/lib/sanityClient'

export interface StudioLandingCard {
  _id: string
  title: string
  slug?: { current: string }
  thumbnail?: {
    asset: any
    hotspot?: any
    crop?: any
  }
}

export interface StudioTerms {
  termsHeader?: string
  termsTitle?: string
  termsIntro?: any
  termsAndConditions?: Array<{
    title: string
    content?: any
  }>
}

export interface StudioLanding extends StudioTerms {
  _id: string
  title: string
  slug?: { current: string }
  metaDescription?: string
  studios?: StudioLandingCard[]
}

export async function getStudioLanding(): Promise<StudioLanding | null> {
  const query = `*[_type == "studioLanding" && _id == "studioLanding"][0] {
    _id,
    title,
    slug,
    metaDescription,
    studios[]-> {
      _id,
      title,
      slug,
      thumbnail
    },
    termsHeader,
    termsTitle,
    termsIntro,
    termsAndConditions[] {
      title,
      content
    }
  }`

  return client.fetch(query)
}
