'use client'

import { createContext, useContext, useState, useRef, useEffect, ReactNode, MutableRefObject } from 'react'
import { usePathname } from 'next/navigation'

interface HeaderScrollContextType {
  translateY: number
  setTranslateY: (value: number) => void
}

const HeaderScrollContext = createContext<HeaderScrollContextType>({
  translateY: 0,
  setTranslateY: () => {},
})

// Separate context for ref - never changes, never causes re-renders
const HeaderScrollRefContext = createContext<MutableRefObject<number>>({ current: 0 })

export function HeaderScrollProvider({ children }: { children: ReactNode }) {
  const [translateY, setTranslateY] = useState(0)
  const translateYRef = useRef(0)
  const pathname = usePathname()

  // Keep ref in sync
  translateYRef.current = translateY

  // Reset to visible on every route change, so a header hidden from the
  // previous page's scroll depth doesn't carry over to the new page
  useEffect(() => {
    setTranslateY(0)
  }, [pathname])

  return (
    <HeaderScrollRefContext.Provider value={translateYRef}>
      <HeaderScrollContext.Provider value={{ translateY, setTranslateY }}>
        {children}
      </HeaderScrollContext.Provider>
    </HeaderScrollRefContext.Provider>
  )
}

export function useHeaderScroll() {
  return useContext(HeaderScrollContext)
}

export function useHeaderScrollRef() {
  return useContext(HeaderScrollRefContext)
}
