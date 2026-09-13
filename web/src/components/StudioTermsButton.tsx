'use client'

import { useState } from 'react'
import { SlidePanel } from './SlidePanel'
import { StudioTerms } from './StudioTerms'
import type { StudioTerms as StudioTermsData } from '@/queries/studioLanding'
import type { Global } from '@/queries/global'

interface Props {
  className?: string
  terms: StudioTermsData
  global: Global
}

export function StudioTermsButton({ className, terms, global }: Props) {
  const [isOpen, setIsOpen] = useState(false)

  const handleOpen = () => {
    setIsOpen(true)
  }

  const handleClose = () => {
    setIsOpen(false)
  }

  return (
    <>
      <button className={className} onClick={handleOpen}>
        <span>{terms.termsHeader || 'Studio Hire Policy'}</span>
      </button>

      <SlidePanel isOpen={isOpen} onClose={handleClose}>
        <StudioTerms onClose={handleClose} terms={terms} global={global} />
      </SlidePanel>
    </>
  )
}
