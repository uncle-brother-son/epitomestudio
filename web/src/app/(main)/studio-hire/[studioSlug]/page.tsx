import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import { getStudioBySlug, getAllStudioSlugs } from '@/queries/studio'
import { getStudioLanding } from '@/queries/studioLanding'
import { getGlobal } from '@/queries/global'
import { urlFor } from '@/lib/sanityImage'
import { HideOnFooter } from '@/components/HideOnFooter'
import { StudioHireButton } from '@/components/StudioHireButton'
import { StudioInfoButton } from '@/components/StudioInfoButton'
import type { Metadata } from 'next'
import { StickyContent } from '@/components/StickyContent'

export const revalidate = false // On-demand revalidation only
export const dynamicParams = false

export async function generateStaticParams() {
  const slugs = await getAllStudioSlugs()
  return slugs.map(({ slug }) => ({ studioSlug: slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ studioSlug: string }> }): Promise<Metadata> {
  const { studioSlug } = await params
  const studio = await getStudioBySlug(studioSlug)

  if (!studio) {
    return {
      title: 'Page Not Found',
    }
  }

  const baseUrl = 'https://www.epitomestudio.co.uk'
  const canonicalPath = `studio-hire/${studio.slug?.current || studioSlug}`
  const pageTitle = studio.title
  const pageDescription = studio.metaDescription || 'Learn about our studio'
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

export default async function StudioPage({ params }: { params: Promise<{ studioSlug: string }> }) {
  const { studioSlug } = await params
  const studio = await getStudioBySlug(studioSlug)

  if (!studio) {
    notFound()
  }

  const global = await getGlobal()
  const landing = await getStudioLanding()

  return (
    <main id="main-content" className="grid_ my-xl gap-y-md lg:gap-y-2 grow">
      {studio?.title && <h1 className="sr-only">{studio.title}</h1>}


      {studio?.imageGallery && studio.imageGallery.length > 0 && (
        <div className='col-start-1 col-span-12 lg:col-start-1 lg:col-span-17 2xl:col-start-1 2xl:col-span-16'>
          <div className='relative rounded overflow-hidden aspect-5/4 lg:aspect-auto lg:h-[calc(100vh-13.75rem)]'>
            <Image
              src={urlFor(studio.imageGallery[0]).width(1200).height(960).url()}
              alt={studio.imageGallery[0].alt || 'Gallery image 1'}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 900px) 100vw, 70vw"
              className="object-cover"
            />
          </div>
        </div>
      )}


      <div className='lg:row-span-2 col-start-1 col-span-12 lg:col-start-19 lg:col-span-6 2xl:col-start-19 2xl:col-span-5 px-2 lg:px-0 flex flex-col lg:justify-between gap-8'>
        
        <StickyContent dTop={20} className="flex flex-col gap-8 lg:sticky">
          {studio?.content && (
            <div className="flex flex-col gap-8 rich">
              <PortableText value={studio.content} />
            </div>
          )}

          <div className='flex flex-row gap-6 items-center'>
            {studio?.hireStudioButtonLabel && (
              <HideOnFooter>
                <StudioHireButton 
                  label={studio.hireStudioButtonLabel}
                  className="btn px-12 lg:px-6 self-start fixed bottom-10 left-1/2 lg:left-0 -translate-x-1/2 lg:translate-x-0 z-10 lg:sticky lg:bottom-20 lg:mt-auto"
                  studio={studio}
                  terms={landing}
                  global={global}
                />
              </HideOnFooter>
            )}

            {studio?.moreInfoButtonLabel && global && landing && (
              <StudioInfoButton 
                label={studio.moreInfoButtonLabel}
                className="link line"
                studio={studio}
                terms={landing}
                global={global}
              />
            )}
          </div>
        </StickyContent>
       
      </div>

      {studio?.imageGallery && studio.imageGallery.length > 1 && (
        <div className='col-start-1 col-span-12 lg:col-start-1 lg:col-span-17 2xl:col-start-1 2xl:col-span-16 flex flex-col gap-2'>
          {studio.imageGallery.slice(1).map((image, index) => (
            <div className='relative aspect-5/4 rounded overflow-hidden' key={index + 1}>
              <Image
                src={urlFor(image).width(1200).height(960).url()}
                alt={image.alt || `Gallery image ${index + 2}`}
                fill
                sizes="(max-width: 900px) 100vw, 70vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      

    </main>
  )
}
