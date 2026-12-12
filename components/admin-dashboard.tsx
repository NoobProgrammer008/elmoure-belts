'use client'

import { useEffect, useState } from 'react'
import { formatCurrencyAmount, type CurrencyCode } from '@/lib/currency'

type AdminOrder = {
  id: string
  orderNumber: string
  status: string
  grandTotalCents: number
  currency: string
  shippingFirstName: string
  shippingLastName: string
  shippingEmail: string
  shippingCity: string
  shippingCountry: string
  createdAt: string
}

type AdminMessage = {
  id: string
  name: string
  email: string
  subject: string
  message: string
  createdAt: string
}

type AdminSubscriber = {
  id: string
  email: string
  createdAt: string
}

const ORDER_STATUSES = [
  'pending_payment',
  'payment_confirmed',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
  'returned',
]

export function AdminDashboard({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated)
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const [dbConnected, setDbConnected] = useState(false)
  const [orders, setOrders] = useState<AdminOrder[]>([])
  const [messages, setMessages] = useState<AdminMessage[]>([])
  const [subscribers, setSubscribers] = useState<AdminSubscriber[]>([])
  const [tab, setTab] = useState<'orders' | 'messages' | 'subscribers'>('orders')
  const [seedMessage, setSeedMessage] = useState<string | null>(null)

  const loadData = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/orders')
      if (res.status === 401) {
        setAuthenticated(false)
        return
      }
      const data = (await res.json()) as {
        databaseConnected: boolean
        orders: AdminOrder[]
        messages: AdminMessage[]
        subscribers: AdminSubscriber[]
      }
      setDbConnected(data.databaseConnected)
      setOrders(data.orders || [])
      setMessages(data.messages || [])
      setSubscribers(data.subscribers || [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (authenticated) {
      void loadData()
    }
  }, [authenticated])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError(null)
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })
    if (!res.ok) {
      setAuthError('Incorrect admin password.')
      return
    }
    setPassword('')
    setAuthenticated(true)
  }

  const handleLogout = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' })
    setAuthenticated(false)
  }

  const handleStatusChange = async (orderId: string, status: string) => {
    await fetch('/api/admin/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, status }),
    })
    await loadData()
  }

  const handleSeed = async () => {
    setSeedMessage(null)
    const res = await fetch('/api/admin/seed', { method: 'POST' })
    const data = (await res.json()) as { seededProducts?: number; error?: string }
    if (!res.ok) {
      setSeedMessage(data.error || 'Failed to seed catalog.')
      return
    }
    setSeedMessage(`Seeded ${data.seededProducts} products into PostgreSQL.`)
  }

  if (!authenticated) {
    return (
      <div className="mx-auto flex max-w-md flex-col px-4 py-24">
        <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          Internal Operations
        </p>
        <h1 className="mt-3 font-serif text-3xl font-normal text-foreground">
          ELMOURE Admin
        </h1>
        <form onSubmit={handleLogin} className="mt-8 flex flex-col gap-4">
          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
            >
              Admin Secret
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 w-full border border-border bg-transparent px-3 text-sm text-foreground focus:border-foreground focus:outline-none"
            />
          </div>
          {authError && <p className="text-xs text-destructive">{authError}</p>}
          <button
            type="submit"
            className="h-12 bg-foreground text-[12px] uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-85"
          >
            Sign In
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-12 md:px-10">
      <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            Operations Console
          </p>
          <h1 className="mt-2 font-serif text-3xl font-normal text-foreground md:text-4xl">
            ELMOURE Atelier Admin
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">
            Database:{' '}
            <span className="text-foreground">
              {dbConnected ? 'Connected (PostgreSQL)' : 'Not Configured (Add DATABASE_URL)'}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {dbConnected && (
            <button
              type="button"
              onClick={handleSeed}
              className="h-10 border border-foreground px-5 text-[11px] uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              Seed Catalog
            </button>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="h-10 border border-border px-5 text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
          >
            Sign Out
          </button>
        </div>
      </div>

      {seedMessage && (
        <p className="mt-4 border border-border bg-secondary px-4 py-3 text-xs text-foreground">
          {seedMessage}
        </p>
      )}

      {/* Tabs */}
      <div className="mt-8 flex gap-6 border-b border-border">
        {[
          { id: 'orders' as const, label: `Orders (${orders.length})` },
          { id: 'messages' as const, label: `Inquiries (${messages.length})` },
          { id: 'subscribers' as const, label: `Subscribers (${subscribers.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`pb-3 text-[11px] uppercase tracking-[0.18em] transition-colors ${
              tab === t.id
                ? 'border-b-2 border-foreground text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="py-16 text-sm text-muted-foreground">Loading...</p>
      ) : !dbConnected ? (
        <div className="mt-8 border border-border p-8">
          <h2 className="font-serif text-xl text-foreground">
            Connect PostgreSQL to Activate Live Persistence
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Add your Neon or Supabase PostgreSQL connection string as{' '}
            <code className="bg-secondary px-1.5 py-0.5 text-foreground">
              DATABASE_URL
            </code>{' '}
            in <code className="bg-secondary px-1.5 py-0.5 text-foreground">.env.local</code>{' '}
            (and in Vercel Environment Variables), then run{' '}
            <code className="bg-secondary px-1.5 py-0.5 text-foreground">
              npx drizzle-kit push
            </code>
            .
          </p>
        </div>
      ) : tab === 'orders' ? (
        <div className="mt-6 overflow-x-auto">
          {orders.length === 0 ? (
            <p className="py-12 text-sm text-muted-foreground">No orders yet.</p>
          ) : (
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-foreground text-[11px] uppercase tracking-[0.16em]">
                  <th className="py-3 pr-4 font-normal">Order</th>
                  <th className="py-3 pr-4 font-normal">Customer</th>
                  <th className="py-3 pr-4 font-normal">Destination</th>
                  <th className="py-3 pr-4 font-normal">Total</th>
                  <th className="py-3 pr-4 font-normal">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-border">
                    <td className="py-4 pr-4 font-medium tabular-nums">
                      {o.orderNumber}
                    </td>
                    <td className="py-4 pr-4">
                      <div>
                        {o.shippingFirstName} {o.shippingLastName}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {o.shippingEmail}
                      </div>
                    </td>
                    <td className="py-4 pr-4 text-muted-foreground">
                      {o.shippingCity}, {o.shippingCountry}
                    </td>
                    <td className="py-4 pr-4 tabular-nums">
                      {formatCurrencyAmount(
                        Math.round(o.grandTotalCents / 100),
                        (o.currency as CurrencyCode) || 'PKR',
                      )}
                    </td>
                    <td className="py-4 pr-4">
                      <select
                        value={o.status}
                        onChange={(e) => handleStatusChange(o.id, e.target.value)}
                        className="border border-border bg-background px-2 py-1 text-xs uppercase tracking-wider text-foreground focus:border-foreground focus:outline-none"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s.replace('_', ' ')}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ) : tab === 'messages' ? (
        <div className="mt-6 flex flex-col gap-4">
          {messages.length === 0 ? (
            <p className="py-12 text-sm text-muted-foreground">
              No contact inquiries yet.
            </p>
          ) : (
            messages.map((m) => (
              <div key={m.id} className="border border-border p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg text-foreground">
                    {m.subject}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {m.name} ({m.email})
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {m.message}
                </p>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="mt-6">
          {subscribers.length === 0 ? (
            <p className="py-12 text-sm text-muted-foreground">
              No newsletter subscribers yet.
            </p>
          ) : (
            <ul className="divide-y divide-border border-t border-b border-border">
              {subscribers.map((s) => (
                <li
                  key={s.id}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <span>{s.email}</span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(s.createdAt).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
