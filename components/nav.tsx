'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, Heart, User, Menu, X, ShoppingBag, Snowflake } from 'lucide-react'
import { useCart } from '@/components/cart-context'
import { useCurrency } from '@/components/currency-context'
import { useWishlist } from '@/components/wishlist-context'
import { Price } from '@/components/price'
import { products } from '@/lib/products'
import { SUPPORTED_CURRENCIES, type CurrencyCode } from '@/lib/currency'
import { isWinterChristmas } from '@/lib/theme-config'

const categories = [
  { label: 'Signature', href: '/category/signature' },
  { label: 'Classic', href: '/category/classic' },
  { label: 'Dress', href: '/category/dress' },
  { label: 'Care', href: '/category/care' },
  { label: 'About', href: '/about' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const pathname = usePathname()
  const { count } = useCart()
  const { count: wishlistCount } = useWishlist()
  const { currency, setCurrency } = useCurrency()

  useEffect(() => {
    setSearchOpen(false)
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!searchOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [searchOpen])

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return products.slice(0, 4)
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 md:h-20 md:px-10"
      >
        {/* Left: category menu (desktop) / hamburger (mobile) */}
        <div className="flex flex-1 items-center">
          <button
            type="button"
            className="md:hidden -ml-1 p-1 text-foreground"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X className="h-5 w-5" strokeWidth={1} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1} />
            )}
          </button>

          <ul className="hidden items-center gap-8 md:flex">
            {categories.map((c) => {
              const isActive = pathname === c.href
              return (
                <li key={c.label}>
                  <Link
                    href={c.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`pb-1 text-[11px] uppercase tracking-[0.18em] transition-all duration-200 active:opacity-40 ${
                      isActive
                        ? 'border-b-[1.5px] border-foreground font-semibold text-foreground'
                        : 'text-foreground/60 hover:text-foreground'
                    }`}
                  >
                    {c.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Center: wordmark */}
        <div className="flex flex-1 justify-center">
          <Link
            href="/"
            aria-label="ELMOURE home"
            className="group relative flex flex-col items-center justify-center text-foreground transition-opacity duration-200 hover:opacity-75"
          >
            <span className="relative font-serif text-2xl font-semibold tracking-[0.35em] pl-[0.35em] leading-tight md:text-[27px] md:font-bold">
              ELMOURE
              {isWinterChristmas && (
                <Snowflake
                  aria-hidden="true"
                  className="elmoure-festive-twinkle absolute -right-4 -top-1.5 h-3.5 w-3.5 text-[#991b1b]"
                  strokeWidth={1.5}
                />
              )}
            </span>
            <div className="mt-1 flex w-full items-center justify-center gap-2 pl-[0.35em]">
              <span
                className={`h-[1.5px] flex-1 ${
                  isWinterChristmas ? 'bg-[#14532d]/70' : 'bg-foreground'
                }`}
              />
              <span
                className={`h-1.5 w-1.5 rounded-full flex-none ${
                  isWinterChristmas
                    ? 'bg-[#991b1b] animate-pulse'
                    : 'bg-foreground'
                }`}
              />
              <span
                className={`h-[1.5px] flex-1 ${
                  isWinterChristmas ? 'bg-[#14532d]/70' : 'bg-foreground'
                }`}
              />
            </div>
          </Link>
        </div>

        {/* Right: currency + icons */}
        <div className="flex flex-1 items-center justify-end gap-4 md:gap-6">
          <label className="hidden sm:flex items-center">
            <span className="sr-only">Currency</span>
            <select
              aria-label="Select currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="cursor-pointer bg-transparent text-[11px] uppercase tracking-[0.16em] text-foreground/80 transition-opacity hover:opacity-60 focus:outline-none"
            >
              {SUPPORTED_CURRENCIES.map((code) => (
                <option key={code} value={code} className="bg-background text-foreground">
                  {code}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            aria-label={searchOpen ? 'Close search' : 'Search'}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((v) => !v)}
            className="text-foreground transition-opacity duration-200 hover:opacity-50"
          >
            {searchOpen ? (
              <X className="h-[18px] w-[18px]" strokeWidth={1} />
            ) : (
              <Search className="h-[18px] w-[18px]" strokeWidth={1} />
            )}
          </button>
          <Link
            href="/wishlist"
            aria-label={`Wishlist, ${wishlistCount} item${wishlistCount === 1 ? '' : 's'}`}
            className="relative hidden text-foreground transition-opacity duration-200 hover:opacity-50 sm:block"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1} />
            {wishlistCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center bg-foreground px-1 text-[9px] font-medium tabular-nums text-background">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link
            href="/account"
            aria-label="Account"
            className="hidden text-foreground transition-opacity duration-200 hover:opacity-50 sm:block"
          >
            <User className="h-[18px] w-[18px]" strokeWidth={1} />
          </Link>
          <Link
            href="/cart"
            aria-label={`Cart, ${count} item${count === 1 ? '' : 's'}`}
            className="relative text-foreground transition-opacity duration-200 hover:opacity-50"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center bg-foreground px-1 text-[9px] font-medium tabular-nums text-background">
                {count}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-border md:hidden">
          <ul className="flex flex-col px-4 py-2">
            {categories.map((c) => {
              const isActive = pathname === c.href
              return (
                <li key={c.label} className="border-b border-border last:border-b-0">
                  <Link
                    href={c.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block py-4 text-[12px] uppercase tracking-[0.18em] transition-opacity active:opacity-40 ${
                      isActive ? 'font-semibold text-foreground' : 'text-foreground/70'
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {c.label}
                  </Link>
                </li>
              )
            })}
            <li className="border-b border-border">
              <Link
                href="/wishlist"
                className="flex items-center justify-between py-4 text-[12px] uppercase tracking-[0.18em] text-foreground/70"
                onClick={() => setOpen(false)}
              >
                <span>Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="text-[11px] tabular-nums text-foreground">
                    ({wishlistCount})
                  </span>
                )}
              </Link>
            </li>
            <li className="flex items-center justify-between py-4">
              <span className="text-[12px] uppercase tracking-[0.18em] text-muted-foreground">
                Currency
              </span>
              <select
                aria-label="Select currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="bg-transparent text-[12px] uppercase tracking-[0.18em] text-foreground focus:outline-none"
              >
                {SUPPORTED_CURRENCIES.map((code) => (
                  <option key={code} value={code} className="bg-background text-foreground">
                    {code}
                  </option>
                ))}
              </select>
            </li>
          </ul>
        </div>
      )}
      {/* Search overlay */}
      {searchOpen && (
        <div className="border-t border-border bg-background">
          <div className="mx-auto max-w-[1600px] px-4 py-8 md:px-10">
            <div className="flex items-center border-b border-foreground/40 focus-within:border-foreground">
              <Search className="mr-3 h-4 w-4 text-muted-foreground" strokeWidth={1} />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search belts, leather, colour..."
                className="w-full bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="ml-3 text-[11px] uppercase tracking-[0.16em] text-muted-foreground hover:text-foreground"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="mt-8">
              <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {query.trim()
                  ? `${searchResults.length} Result${searchResults.length === 1 ? '' : 's'}`
                  : 'Featured Pieces'}
              </p>

              {searchResults.length === 0 ? (
                <p className="py-6 text-sm text-muted-foreground">
                  No pieces found matching &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6">
                  {searchResults.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/product/${p.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="group block"
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-secondary">
                        <Image
                          src={p.image || '/placeholder.svg'}
                          alt={p.name}
                          fill
                          sizes="(max-width: 640px) 50vw, 25vw"
                          className={`object-cover transition-transform duration-500 ${
                            p.image === '/images/product-3.png'
                              ? 'scale-[1.18] group-hover:scale-[1.24]'
                              : 'group-hover:scale-105'
                          }`}
                        />
                      </div>
                      <div className="mt-3 flex items-baseline justify-between gap-2">
                        <span className="text-[13px] text-foreground">{p.name}</span>
                        <span className="text-[12px] tabular-nums text-muted-foreground">
                          <Price amount={p.price} />
                        </span>
                      </div>
                      <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        {p.color}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
