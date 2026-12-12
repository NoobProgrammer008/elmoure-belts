import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { CartProvider } from '@/components/cart-context'
import { CurrencyProvider } from '@/components/currency-context'
import { WishlistProvider } from '@/components/wishlist-context'
import { WinterChristmasOverlay } from '@/components/winter-christmas-overlay'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.elmoure.com',
  ),
  title: 'ELMOURE — Handcrafted Leather Belts',
  description:
    'Handcrafted leather belts made in Europe from full-grain and vegetable-tanned leather. Discover the ELMOURE collection.',
  openGraph: {
    title: 'ELMOURE — Handcrafted Leather Belts',
    description:
      'Handcrafted leather belts made from full-grain and vegetable-tanned leather. Discover the ELMOURE collection.',
    url: 'https://www.elmoure.com',
    siteName: 'ELMOURE',
    images: [{ url: '/images/hero.png', width: 1200, height: 630, alt: 'ELMOURE Handcrafted Leather Belts' }],
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
      <body className="antialiased font-sans">
        <WinterChristmasOverlay />
        <CurrencyProvider>
          <WishlistProvider>
            <CartProvider>{children}</CartProvider>
          </WishlistProvider>
        </CurrencyProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
