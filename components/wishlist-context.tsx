'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const STORAGE_KEY = 'elmoure-wishlist'

type WishlistContextValue = {
  slugs: string[]
  count: number
  has: (slug: string) => boolean
  toggle: (slug: string) => void
  remove: (slug: string) => void
}

const WishlistContext = createContext<WishlistContextValue | null>(null)

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as unknown
        if (Array.isArray(parsed)) {
          setSlugs(parsed.filter((s): s is string => typeof s === 'string'))
        }
      }
    } catch {
      // ignore malformed storage
    }
  }, [])

  const persist = (next: string[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // ignore quota errors
    }
  }

  const value = useMemo<WishlistContextValue>(
    () => ({
      slugs,
      count: slugs.length,
      has: (slug) => slugs.includes(slug),
      toggle: (slug) => {
        setSlugs((prev) => {
          const next = prev.includes(slug)
            ? prev.filter((s) => s !== slug)
            : [...prev, slug]
          persist(next)
          return next
        })
      },
      remove: (slug) => {
        setSlugs((prev) => {
          const next = prev.filter((s) => s !== slug)
          persist(next)
          return next
        })
      },
    }),
    [slugs],
  )

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return ctx
}
