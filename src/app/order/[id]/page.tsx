'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { CheckCircle, Circle, Loader2, Package, Printer, Shield, Truck, Home, Clock } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import Link from 'next/link'

type OrderStatus =
  | 'PENDING'
  | 'MODEL_GENERATED'
  | 'PAYMENT_RECEIVED'
  | 'SENT_TO_PRINTER'
  | 'PRINTING'
  | 'QUALITY_CHECK'
  | 'DISPATCHED'
  | 'DELIVERED'

interface OrderData {
  id: string
  status: OrderStatus
  trackingNumber?: string
  carrier?: string
  createdAt: string
  updatedAt: string
  material?: string
  size?: string
  quantity?: number
  total?: number
  prompt?: string
}

const TIMELINE: { status: OrderStatus; label: string; desc: string; icon: React.ReactNode }[] = [
  {
    status: 'PENDING',
    label: 'Order Confirmed',
    desc: 'Your order has been received and is being processed.',
    icon: <CheckCircle size={20} />,
  },
  {
    status: 'MODEL_GENERATED',
    label: 'Model Generated',
    desc: 'Your 3D model has been generated and approved.',
    icon: <Package size={20} />,
  },
  {
    status: 'PAYMENT_RECEIVED',
    label: 'Payment Received',
    desc: 'Payment confirmed. Your order is queued for printing.',
    icon: <Shield size={20} />,
  },
  {
    status: 'SENT_TO_PRINTER',
    label: 'Sent to Printer',
    desc: 'Your model has been dispatched to our print farm.',
    icon: <Printer size={20} />,
  },
  {
    status: 'PRINTING',
    label: 'Printing',
    desc: 'Your model is currently being printed.',
    icon: <Loader2 size={20} />,
  },
  {
    status: 'QUALITY_CHECK',
    label: 'Quality Check',
    desc: 'Your print is being inspected and packaged.',
    icon: <Shield size={20} />,
  },
  {
    status: 'DISPATCHED',
    label: 'Dispatched',
    desc: 'Your order has been handed to the courier.',
    icon: <Truck size={20} />,
  },
  {
    status: 'DELIVERED',
    label: 'Delivered',
    desc: 'Your order has been delivered. Enjoy your print!',
    icon: <Home size={20} />,
  },
]

const STATUS_INDEX: Record<OrderStatus, number> = {
  PENDING: 0,
  MODEL_GENERATED: 1,
  PAYMENT_RECEIVED: 2,
  SENT_TO_PRINTER: 3,
  PRINTING: 4,
  QUALITY_CHECK: 5,
  DISPATCHED: 6,
  DELIVERED: 7,
}

function TimelineStep({
  step,
  currentIndex,
  stepIndex,
  timestamp,
}: {
  step: (typeof TIMELINE)[number]
  currentIndex: number
  stepIndex: number
  timestamp?: string
}) {
  const isDone = stepIndex < currentIndex
  const isActive = stepIndex === currentIndex
  const isPending = stepIndex > currentIndex

  return (
    <div className="flex gap-4 relative">
      {/* Line connector */}
      {stepIndex < TIMELINE.length - 1 && (
        <div
          className="absolute left-5 top-10 w-0.5 h-full -z-0"
          style={{ background: isDone ? '#3A6647' : 'rgba(58,102,71,0.2)' }}
        />
      )}

      {/* Icon */}
      <div
        className={`relative z-10 w-10 h-10 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
          isDone
            ? 'border-fern bg-fern text-cream'
            : isActive
            ? 'border-brass text-brass bg-brass/10 brass-pulse'
            : 'border-fern/20 text-stone/40'
        }`}
      >
        {isActive && step.status === 'PRINTING' ? (
          <Loader2 size={20} className="animate-spin" />
        ) : (
          step.icon
        )}
      </div>

      {/* Content */}
      <div className="pb-8 flex-1">
        <div className="flex items-center justify-between mb-1">
          <h3
            className={`font-ui font-medium text-sm ${
              isDone ? 'text-cream' : isActive ? 'text-brass' : 'text-stone/40'
            }`}
          >
            {step.label}
          </h3>
          {(isDone || isActive) && timestamp && (
            <span className="font-mono-dm text-xs text-stone/60">
              {new Date(timestamp).toLocaleString('en-GB', {
                day: 'numeric',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          )}
        </div>
        <p className={`font-ui text-xs leading-relaxed ${isDone || isActive ? 'text-stone' : 'text-stone/30'}`}>
          {step.desc}
        </p>
      </div>
    </div>
  )
}

export default function OrderPage() {
  const params = useParams()
  const orderId = params.id as string

  const [order, setOrder] = useState<OrderData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchStatus = async () => {
    try {
      const res = await fetch(`/api/order/${orderId}/status`)
      if (!res.ok) throw new Error('Order not found')
      const data = await res.json()
      setOrder(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStatus()
    const interval = setInterval(fetchStatus, 30000)
    return () => clearInterval(interval)
  }, [orderId])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={40} className="text-brass animate-spin" />
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-3xl text-cream mb-3">Order not found</p>
          <p className="font-ui text-stone text-sm mb-6">{error || 'This order could not be loaded.'}</p>
          <Link href="/dashboard" className="text-brass font-ui text-sm hover:underline">
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  const currentIndex = STATUS_INDEX[order.status]

  return (
    <>
      {/* Header */}
      <div className="pt-28 pb-12 px-6 border-b border-fern/20" style={{ background: 'var(--forest)' }}>
        <div className="max-w-4xl mx-auto">
          <FadeUp>
            <p className="font-mono-dm text-xs text-stone mb-2">
              Order #{orderId.slice(-8).toUpperCase()}
            </p>
            <h1 className="font-display text-4xl text-cream mb-2">Order Status</h1>
            {order.prompt && (
              <p className="font-mono-dm text-sm text-brass">"{order.prompt.slice(0, 80)}{order.prompt.length > 80 ? '…' : ''}"</p>
            )}
          </FadeUp>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Timeline */}
        <div className="lg:col-span-2">
          <FadeUp>
            <div className="bg-forest border border-fern/20 rounded-lg p-8">
              <h2 className="font-display text-2xl text-cream mb-8">Live Timeline</h2>
              <div className="space-y-0">
                {TIMELINE.map((step, i) => (
                  <TimelineStep
                    key={step.status}
                    step={step}
                    currentIndex={currentIndex}
                    stepIndex={i}
                    timestamp={i <= currentIndex ? order.updatedAt : undefined}
                  />
                ))}
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Order summary */}
          <FadeUp delay={100}>
            <div className="bg-forest border border-fern/20 rounded-lg p-6">
              <h3 className="font-mono-dm text-xs text-stone uppercase tracking-widest mb-5">Order Summary</h3>
              <div className="flex items-center gap-3 mb-5 pb-5 border-b border-fern/20">
                <div className="w-12 h-12 rounded bg-deep-forest flex items-center justify-center text-2xl">📦</div>
                <div>
                  <p className="font-ui text-sm text-cream">{order.prompt?.slice(0, 40) || 'Custom 3D Print'}</p>
                  <p className="font-mono-dm text-xs text-stone">{order.material} · {order.size}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between font-ui text-sm">
                  <span className="text-stone">Quantity</span>
                  <span className="text-cream">{order.quantity || 1}</span>
                </div>
                <div className="flex justify-between font-ui text-sm">
                  <span className="text-stone">Total paid</span>
                  <span className="text-brass font-medium">£{order.total?.toFixed(2) || '—'}</span>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Tracking */}
          {order.trackingNumber && (
            <FadeUp delay={200}>
              <div className="bg-forest border border-fern/20 rounded-lg p-6">
                <h3 className="font-mono-dm text-xs text-stone uppercase tracking-widest mb-4">Tracking</h3>
                <p className="font-ui text-xs text-stone mb-1">Carrier</p>
                <p className="font-ui text-sm text-cream mb-4">{order.carrier || 'Royal Mail'}</p>
                <p className="font-ui text-xs text-stone mb-1">Tracking Number</p>
                <p className="font-mono-dm text-sm text-brass">{order.trackingNumber}</p>
                <a
                  href={`https://www.royalmail.com/track-your-item#/tracking-results/${order.trackingNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block text-center bg-brass text-deep-forest font-ui font-medium text-sm py-2.5 rounded hover:bg-brass-light transition-colors"
                >
                  Track on Royal Mail →
                </a>
              </div>
            </FadeUp>
          )}

          {/* Placed date */}
          <FadeUp delay={300}>
            <div className="bg-forest border border-fern/20 rounded-lg p-6">
              <div className="flex items-center gap-2 text-stone mb-2">
                <Clock size={14} />
                <span className="font-mono-dm text-xs uppercase tracking-widest">Placed</span>
              </div>
              <p className="font-ui text-sm text-cream">
                {new Date(order.createdAt).toLocaleDateString('en-GB', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
            </div>
          </FadeUp>

          <Link
            href="/dashboard"
            className="block text-center border border-fern/30 text-stone font-ui text-sm py-3 rounded hover:border-brass hover:text-brass transition-colors"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </>
  )
}
