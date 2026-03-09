'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Package, Star, Bookmark, Settings, ChevronRight, ExternalLink, RefreshCw, Trash2, Crown } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'

// Mock data for demo
const MOCK_ORDERS = [
  { id: 'ord_1a2b3c4d', product: 'Custom Dragon Figurine', status: 'DELIVERED', date: '2025-03-01', price: 42.99 },
  { id: 'ord_5e6f7g8h', product: 'Geometric Vase (Large)', status: 'PRINTING', date: '2025-03-07', price: 38.50 },
  { id: 'ord_9i0j1k2l', product: 'Name Desk Plaque', status: 'PAYMENT_RECEIVED', date: '2025-03-09', price: 18.00 },
]

const MOCK_MODELS = [
  { id: 'm1', prompt: 'A small dragon holding a USB stick', emoji: '🐉', date: '2025-03-05' },
  { id: 'm2', prompt: 'Miniature medieval castle with four towers', emoji: '🏰', date: '2025-02-28' },
  { id: 'm3', prompt: 'Geometric vase with hexagonal pattern', emoji: '🏺', date: '2025-02-20' },
]

const STATUS_COLOURS: Record<string, string> = {
  PENDING: 'text-stone border-stone/40',
  MODEL_GENERATED: 'text-blue-400 border-blue-400/40',
  PAYMENT_RECEIVED: 'text-amber-400 border-amber-400/40',
  SENT_TO_PRINTER: 'text-amber-400 border-amber-400/40',
  PRINTING: 'text-brass border-brass/40',
  QUALITY_CHECK: 'text-brass border-brass/40',
  DISPATCHED: 'text-fern border-fern/40',
  DELIVERED: 'text-green-400 border-green-400/40',
}

const STATUS_LABELS: Record<string, string> = {
  PENDING: 'Pending',
  MODEL_GENERATED: 'Model Ready',
  PAYMENT_RECEIVED: 'Paid',
  SENT_TO_PRINTER: 'At Printer',
  PRINTING: 'Printing',
  QUALITY_CHECK: 'QC Check',
  DISPATCHED: 'Dispatched',
  DELIVERED: 'Delivered',
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const [activeTab, setActiveTab] = useState<'orders' | 'models' | 'settings' | 'billing'>('orders')

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brass border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (status === 'unauthenticated') {
    redirect('/login')
  }

  const user = session?.user

  return (
    <>
      {/* Header */}
      <div className="pt-28 pb-12 px-6" style={{ background: 'var(--forest)' }}>
        <div className="max-w-6xl mx-auto">
          <FadeUp>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-2">Your account</p>
                <h1 className="font-display text-4xl text-cream">
                  Welcome back, {user?.name?.split(' ')[0] || 'Maker'}
                </h1>
              </div>
              <Link
                href="/create"
                className="inline-flex items-center gap-2 bg-brass text-deep-forest font-ui font-medium text-sm px-6 py-3 rounded hover:bg-brass-light transition-colors"
              >
                ✦ New Creation
              </Link>
            </div>
          </FadeUp>

          {/* Summary cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { label: 'Total Orders', value: MOCK_ORDERS.length, icon: <Package size={18} className="text-brass" /> },
              { label: 'Active Orders', value: MOCK_ORDERS.filter(o => o.status !== 'DELIVERED').length, icon: <RefreshCw size={18} className="text-fern" /> },
              { label: 'Saved Models', value: MOCK_MODELS.length, icon: <Bookmark size={18} className="text-stone" /> },
              { label: 'Tier', value: 'FREE', icon: <Crown size={18} className="text-brass" /> },
            ].map((card) => (
              <div key={card.label} className="bg-deep-forest border border-fern/20 rounded-lg p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-forest flex items-center justify-center">
                  {card.icon}
                </div>
                <div>
                  <p className="font-mono-dm text-xs text-stone">{card.label}</p>
                  <p className="font-display text-xl text-cream">{card.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="border-b border-fern/20 px-6 bg-forest">
        <div className="max-w-6xl mx-auto flex gap-0">
          {[
            { id: 'orders', label: 'Orders', icon: <Package size={14} /> },
            { id: 'models', label: 'Saved Models', icon: <Bookmark size={14} /> },
            { id: 'settings', label: 'Settings', icon: <Settings size={14} /> },
            { id: 'billing', label: 'Billing', icon: <Crown size={14} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-4 font-ui text-sm border-b-2 transition-all ${
                activeTab === tab.id
                  ? 'border-brass text-brass'
                  : 'border-transparent text-stone hover:text-cream'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Orders tab */}
        {activeTab === 'orders' && (
          <FadeUp>
            <div className="bg-forest border border-fern/20 rounded-lg overflow-hidden">
              <div className="p-6 border-b border-fern/20">
                <h2 className="font-display text-2xl text-cream">Your Orders</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-fern/20">
                      {['Order ID', 'Product', 'Status', 'Date', 'Price', ''].map((h) => (
                        <th key={h} className="text-left px-6 py-3 font-mono-dm text-xs text-stone uppercase tracking-wider">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-fern/10">
                    {MOCK_ORDERS.map((order) => (
                      <tr key={order.id} className="hover:bg-deep-forest/40 transition-colors">
                        <td className="px-6 py-4 font-mono-dm text-xs text-stone">
                          #{order.id.slice(-8).toUpperCase()}
                        </td>
                        <td className="px-6 py-4 font-ui text-sm text-cream">{order.product}</td>
                        <td className="px-6 py-4">
                          <span className={`font-mono-dm text-xs border px-2 py-0.5 rounded ${STATUS_COLOURS[order.status]}`}>
                            {STATUS_LABELS[order.status]}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-ui text-xs text-stone">
                          {new Date(order.date).toLocaleDateString('en-GB')}
                        </td>
                        <td className="px-6 py-4 font-display text-lg text-brass">£{order.price.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <Link
                            href={`/order/${order.id}`}
                            className="flex items-center gap-1 text-stone hover:text-brass font-ui text-xs transition-colors"
                          >
                            View <ChevronRight size={12} />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </FadeUp>
        )}

        {/* Models tab */}
        {activeTab === 'models' && (
          <FadeUp>
            <div>
              <h2 className="font-display text-2xl text-cream mb-6">Saved Models</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {MOCK_MODELS.map((model) => (
                  <div key={model.id} className="bg-forest border border-fern/20 rounded-lg overflow-hidden group card-hover">
                    <div className="h-40 flex items-center justify-center" style={{ background: 'rgba(15,26,18,0.5)' }}>
                      <span className="text-6xl">{model.emoji}</span>
                    </div>
                    <div className="p-4">
                      <p className="font-mono-dm text-xs text-brass mb-1 line-clamp-2">"{model.prompt}"</p>
                      <p className="font-ui text-xs text-stone mb-4">
                        {new Date(model.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                      <div className="flex gap-2">
                        <Link
                          href={`/create?mode=upload`}
                          className="flex-1 flex items-center justify-center gap-1.5 bg-brass text-deep-forest font-ui font-medium text-xs py-2 rounded hover:bg-brass-light transition-colors"
                        >
                          <RefreshCw size={12} /> Reorder
                        </Link>
                        <button className="p-2 border border-fern/30 text-stone hover:border-red-500/50 hover:text-red-400 rounded transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        )}

        {/* Settings tab */}
        {activeTab === 'settings' && (
          <FadeUp>
            <div className="max-w-xl">
              <h2 className="font-display text-2xl text-cream mb-8">Account Settings</h2>
              <div className="bg-forest border border-fern/20 rounded-lg p-6 space-y-5">
                {[
                  { label: 'Full Name', value: user?.name || '', type: 'text' },
                  { label: 'Email', value: user?.email || '', type: 'email' },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="font-mono-dm text-xs text-stone uppercase tracking-wider block mb-2">{field.label}</label>
                    <input
                      type={field.type}
                      defaultValue={field.value}
                      className="w-full px-4 py-3 rounded text-sm"
                    />
                  </div>
                ))}
                <div>
                  <label className="font-mono-dm text-xs text-stone uppercase tracking-wider block mb-2">Delivery Address</label>
                  <textarea
                    rows={3}
                    placeholder="Your default shipping address…"
                    className="w-full px-4 py-3 rounded text-sm resize-none"
                  />
                </div>
                <div className="pt-2">
                  <p className="font-mono-dm text-xs text-stone uppercase tracking-wider mb-3">Notifications</p>
                  {['Order updates by email', 'Dispatch confirmation', 'Weekly newsletter'].map((pref) => (
                    <label key={pref} className="flex items-center gap-3 mb-2 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 accent-amber-600" />
                      <span className="font-ui text-sm text-stone">{pref}</span>
                    </label>
                  ))}
                </div>
                <button className="w-full bg-brass text-deep-forest font-ui font-medium text-sm py-3 rounded hover:bg-brass-light transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
          </FadeUp>
        )}

        {/* Billing tab */}
        {activeTab === 'billing' && (
          <FadeUp>
            <div className="max-w-xl">
              <h2 className="font-display text-2xl text-cream mb-8">Billing & Plan</h2>
              <div className="bg-forest border border-fern/20 rounded-lg p-6 mb-5">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="font-mono-dm text-xs text-stone mb-1">Current Plan</p>
                    <p className="font-display text-2xl text-cream">Free</p>
                  </div>
                  <span className="font-mono-dm text-xs text-stone border border-fern/30 px-3 py-1 rounded-full">
                    FREE TIER
                  </span>
                </div>
                <div className="space-y-2 mb-6">
                  {['5 designs per month', 'PLA material only', '7–10 day delivery'].map((f) => (
                    <div key={f} className="flex items-center gap-2 font-ui text-sm text-stone">
                      <div className="w-1.5 h-1.5 rounded-full bg-fern" />
                      {f}
                    </div>
                  ))}
                </div>
                <div className="border-t border-fern/20 pt-5">
                  <p className="font-display text-xl text-cream mb-1">Upgrade to Pro</p>
                  <p className="font-ui text-sm text-stone mb-5">
                    Unlimited designs, all materials, 3–5 day delivery. £9.99/mo.
                  </p>
                  <Link
                    href="/signup?plan=pro"
                    className="block w-full text-center bg-brass text-deep-forest font-ui font-medium text-sm py-3 rounded hover:bg-brass-light transition-colors"
                  >
                    Upgrade to Pro →
                  </Link>
                </div>
              </div>
            </div>
          </FadeUp>
        )}
      </div>
    </>
  )
}
