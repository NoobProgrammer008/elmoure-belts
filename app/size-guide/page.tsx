import type { Metadata } from 'next'
import Link from 'next/link'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Size Guide — ELMOURE',
  description:
    'Size conversions and measuring guidance for ELMOURE ready-to-wear, footwear, and leather goods.',
}

type Table = {
  id: string
  title: string
  note?: string
  headers: string[]
  rows: string[][]
}

const tables: Table[] = [
  {
    id: 'women',
    title: 'Women — Ready-to-Wear',
    headers: ['Size', 'UK', 'US', 'EU', 'Bust (cm)', 'Waist (cm)'],
    rows: [
      ['XS', '6', '2', '34', '82', '64'],
      ['S', '8', '4', '36', '86', '68'],
      ['M', '10', '6', '38', '90', '72'],
      ['L', '12', '8', '40', '94', '76'],
      ['XL', '14', '10', '42', '98', '80'],
    ],
  },
  {
    id: 'men',
    title: 'Men — Ready-to-Wear',
    headers: ['Size', 'Chest (in)', 'EU', 'Waist (in)', 'Neck (cm)'],
    rows: [
      ['XS', '34', '44', '28', '37'],
      ['S', '36', '46', '30', '38'],
      ['M', '38', '48', '32', '39'],
      ['L', '40', '50', '34', '41'],
      ['XL', '42', '52', '36', '43'],
    ],
  },
  {
    id: 'footwear',
    title: 'Footwear',
    note: 'Whole sizes only. If you are between sizes, we recommend sizing up.',
    headers: ['EU', 'UK', 'US (M)', 'US (W)', 'Length (cm)'],
    rows: [
      ['39', '5', '6', '8', '24.5'],
      ['40', '6', '7', '9', '25.5'],
      ['41', '7', '8', '10', '26.5'],
      ['42', '8', '9', '11', '27.5'],
      ['43', '9', '10', '12', '28.5'],
      ['44', '10', '11', '13', '29.5'],
      ['45', '11', '12', '14', '30.5'],
    ],
  },
]

const measurements = [
  {
    title: 'Bust / Chest',
    body: 'Measure around the fullest part, keeping the tape level and relaxed under the arms.',
  },
  {
    title: 'Waist',
    body: 'Measure around the narrowest part of the natural waistline, without pulling the tape tight.',
  },
  {
    title: 'Foot Length',
    body: 'Stand on a sheet of paper and mark heel to longest toe. Measure the distance in centimetres.',
  },
]

export default function SizeGuidePage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />

      <section className="mx-auto max-w-[1600px] px-4 py-12 md:px-10 md:py-16">
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          Fit & Measurements
        </p>
        <h1 className="mt-4 font-serif text-4xl font-normal text-foreground md:text-6xl">
          Size Guide
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Our pieces are cut to a considered, true-to-size fit. Use the
          conversions below as a guide, and contact client care if you would
          like a personal fitting recommendation.
        </p>
      </section>

      {/* Tables */}
      <section className="mx-auto max-w-[1600px] px-4 pb-8 md:px-10">
        <div className="flex flex-col gap-16">
          {tables.map((table) => (
            <div key={table.id}>
              <h2 className="mb-2 font-serif text-2xl font-normal text-foreground md:text-3xl">
                {table.title}
              </h2>
              {table.note && (
                <p className="mb-5 text-[12px] leading-relaxed text-muted-foreground">
                  {table.note}
                </p>
              )}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-foreground">
                      {table.headers.map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="py-3 pr-4 text-[11px] font-normal uppercase tracking-[0.16em] text-foreground"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row) => (
                      <tr
                        key={row[0]}
                        className="border-b border-border last:border-b-0"
                      >
                        {row.map((cell, i) => (
                          <td
                            key={i}
                            className={`py-3 pr-4 text-sm tabular-nums ${
                              i === 0
                                ? 'text-foreground'
                                : 'text-muted-foreground'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How to measure */}
      <section className="mx-auto max-w-[1600px] border-t border-border px-4 py-16 md:px-10 md:py-24">
        <h2 className="font-serif text-3xl font-normal text-foreground md:text-4xl">
          How to Measure
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {measurements.map((m) => (
            <div key={m.title} className="border-t border-border pt-6">
              <h3 className="text-[12px] uppercase tracking-[0.18em] text-foreground">
                {m.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {m.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center px-4 py-16 text-center md:py-20">
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Still unsure of your size? Our client care team is happy to help.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex h-12 items-center justify-center border border-foreground px-10 text-[12px] uppercase tracking-[0.2em] text-foreground transition-colors duration-200 hover:bg-foreground hover:text-background"
          >
            Contact Us
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
