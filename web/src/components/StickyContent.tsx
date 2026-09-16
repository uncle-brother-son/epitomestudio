'use client'

import { ReactNode, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

interface StickyContentProps {
  children: ReactNode
  className?: string
  mTop?: number
  dTop?: number
}

export function StickyContent({ children, className = '', mTop, dTop }: StickyContentProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const headerHeightRef = useRef<number>(0)
  const pathname = usePathname()
  
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    
    let ticking = false
    
    // Cache header height to avoid forced reflow on every scroll
    const cacheHeaderHeight = () => {
      const header = document.querySelector('header')
      if (header) {
        headerHeightRef.current = header.offsetHeight
      }
    }
    
    // Initial cache
    cacheHeaderHeight()
    
    const updatePosition = () => {
      const isMobile = window.innerWidth < 1024
      
      // Skip mobile if mTop not defined
      if (isMobile && mTop === undefined) {
        container.style.removeProperty('top')
        return
      }
      
      // Skip desktop if dTop not defined
      if (!isMobile && dTop === undefined) {
        container.style.removeProperty('top')
        return
      }
      
      // Use appropriate value
      const currentTop = isMobile ? mTop : dTop
      const topPx = (currentTop! / 4) * 16
      
      const header = document.querySelector('header')
      if (!header) return
      
      const headerStyle = window.getComputedStyle(header)
      const matrix = headerStyle.transform
      
      if (matrix && matrix !== 'none') {
        const values = matrix.match(/matrix\((.+)\)/)
        if (values && values[1]) {
          const matrixValues = values[1].split(', ')
          const headerTranslateY = parseFloat(matrixValues[5] || '0')
          
          // Use cached height instead of reading offsetHeight on every frame
          const headerHeight = headerHeightRef.current
          
          // Calculate offset: when header is fully visible (translateY=0), offset = headerHeight
          // when header is hidden (translateY=-headerHeight), offset = 0
          const offset = headerHeight + headerTranslateY
          
          container.style.setProperty('top', `${topPx + offset}px`)
        }
      }
      
      ticking = false
    }
    
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updatePosition)
        ticking = true
      }
    }
    
    const onResize = () => {
      cacheHeaderHeight() // Recalculate on resize
      updatePosition()
    }
    
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    updatePosition()
    
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [mTop, dTop])

  // Recalculate after route changes - persisted layouts (e.g. Header) may not have
  // committed their reset yet in the same tick, so defer a frame before reading them
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const raf = requestAnimationFrame(() => {
      const header = document.querySelector('header')
      if (header) {
        headerHeightRef.current = header.offsetHeight
      }

      const isMobile = window.innerWidth < 1024
      if (isMobile && mTop === undefined) {
        container.style.removeProperty('top')
        return
      }
      if (!isMobile && dTop === undefined) {
        container.style.removeProperty('top')
        return
      }

      const currentTop = isMobile ? mTop : dTop
      const topPx = (currentTop! / 4) * 16

      if (!header) return
      const matrix = window.getComputedStyle(header).transform
      if (matrix && matrix !== 'none') {
        const values = matrix.match(/matrix\((.+)\)/)
        if (values && values[1]) {
          const matrixValues = values[1].split(', ')
          const headerTranslateY = parseFloat(matrixValues[5] || '0')
          const offset = headerHeightRef.current + headerTranslateY
          container.style.setProperty('top', `${topPx + offset}px`)
        }
      }
    })

    return () => cancelAnimationFrame(raf)
  }, [pathname, mTop, dTop])
  
  return (
    <div 
      ref={containerRef}
      className={className}
    >
      {children}
    </div>
  )
}

