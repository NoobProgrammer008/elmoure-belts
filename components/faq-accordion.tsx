'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

type FaqItem = { question: string; answer: string }

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <ul className="border-t border-border">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <li key={item.question} className="border-b border-border">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span className="text-sm text-foreground md:text-base">
                {item.question}
              </span>
              {isOpen ? (
                <Minus className="h-4 w-4 flex-none text-foreground" strokeWidth={1} />
              ) : (
                <Plus className="h-4 w-4 flex-none text-foreground" strokeWidth={1} />
              )}
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-6 text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
