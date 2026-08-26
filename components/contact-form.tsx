'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4 border border-border p-8">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground">
          <Check className="h-5 w-5 text-foreground" strokeWidth={1} />
        </span>
        <h3 className="font-serif text-xl font-normal text-foreground">
          Message Received
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Thank you for reaching out. Our client care team will respond within
          two business days.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            className="h-12 w-full border border-border bg-transparent px-3 text-sm text-foreground transition-colors focus:border-foreground focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="h-12 w-full border border-border bg-transparent px-3 text-sm text-foreground transition-colors focus:border-foreground focus:outline-none"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="subject"
          className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
        >
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          required
          className="h-12 w-full border border-border bg-transparent px-3 text-sm text-foreground transition-colors focus:border-foreground focus:outline-none"
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="w-full resize-none border border-border bg-transparent p-3 text-sm leading-relaxed text-foreground transition-colors focus:border-foreground focus:outline-none"
        />
      </div>
      <button
        type="submit"
        className="mt-2 flex h-12 items-center justify-center bg-foreground px-10 text-[12px] uppercase tracking-[0.2em] text-background transition-opacity duration-200 hover:opacity-85 sm:self-start"
      >
        Send Message
      </button>
    </form>
  )
}
