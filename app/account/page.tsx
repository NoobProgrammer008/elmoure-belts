import Link from 'next/link'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'

export default function AccountPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Nav />
      <main className="flex flex-1 items-center justify-center px-4 py-24 text-center">
        <div className="max-w-md">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Client services</p>
          <h1 className="mt-4 font-serif text-4xl font-normal">Your account</h1>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Account access is coming soon. Our client care team is available for personal assistance.</p>
          <Link href="/contact" className="mt-8 inline-flex h-12 items-center border border-foreground px-8 text-[11px] uppercase tracking-[0.2em] transition-colors hover:bg-foreground hover:text-background">Contact us</Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
