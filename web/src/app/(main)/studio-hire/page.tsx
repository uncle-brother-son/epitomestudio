import Image from 'next/image'
import Link from 'next/link'
import { getStudioLanding } from '@/queries/studioLanding'
import { urlFor } from '@/lib/sanityImage'
import type { Metadata } from 'next'

export const revalidate = false // On-demand revalidation only


export async function generateMetadata(): Promise<Metadata> {
  const landing = await getStudioLanding()
  const baseUrl = 'https://www.epitomestudio.co.uk'
  const canonicalPath = landing?.slug?.current || 'studio-hire'
  const pageTitle = landing?.title || 'Studio Hire'
  const pageDescription = landing?.metaDescription || 'Hire our studios'
  const canonicalUrl = `${baseUrl}/${canonicalPath}`

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
    },
  }
}

export default async function StudioHireLandingPage() {
  const landing = await getStudioLanding()
  const studios = landing?.studios || []

  return (
    <main id="main-content" className="grid_ my-xl gap-y-2 grow">
      {landing?.title && <h1 className="sr-only">{landing.title}</h1>}

      {studios.map((studio) => (
        <Link
          key={studio._id}
          href={`/studio-hire/${studio.slug?.current}`}
          className="col-start-1 col-span-12 lg:col-span-12 relative rounded overflow-hidden aspect-5/4 lg:aspect-auto lg:h-[calc(100vh-11rem)] group"
        >
          {studio.thumbnail && (
            <Image
              src={urlFor(studio.thumbnail).width(1200).height(960).url()}
              alt={studio.title}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
              className="object-cover"
            />
          )}
          <span className="btn absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <span>{studio.title}</span>
          </span>
        </Link>
      ))}
    </main>
  )
}
