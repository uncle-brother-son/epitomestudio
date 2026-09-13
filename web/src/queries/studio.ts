import { client } from '@/lib/sanityClient'

export interface Studio {
  _id: string
  title: string
  slug?: { current: string }
  thumbnail?: {
    asset: any
    hotspot?: any
    crop?: any
  }
  content?: any
  moreInfoButtonLabel?: string
  hireStudioButtonLabel?: string
  imageGallery?: Array<{
    asset: any
    alt?: string
    caption?: string
    hotspot?: any
    crop?: any
  }>
  metaDescription?: string
  infoPack?: {
    asset: {
      url: string
    }
  }
  features?: any
  clients?: any
  studioInformation?: Array<{
    title: string
    content?: any
  }>
}

const studioProjection = `{
  _id,
  title,
  slug,
  thumbnail,
  content,
  moreInfoButtonLabel,
  hireStudioButtonLabel,
  imageGallery[] {
    asset,
    alt,
    caption,
    hotspot,
    crop
  },
  metaDescription,
  infoPack {
    asset-> {
      url
    }
  },
  features,
  clients,
  studioInformation[] {
    title,
    content
  }
}`

export async function getStudioBySlug(slug: string): Promise<Studio | null> {
  const query = `*[_type == "studio" && slug.current == $slug][0] ${studioProjection}`

  return client.fetch(query, { slug })
}

export async function getAllStudioSlugs(): Promise<Array<{ slug: string }>> {
  const query = `*[_type == "studio" && defined(slug.current)] { "slug": slug.current }`

  return client.fetch(query)
}
