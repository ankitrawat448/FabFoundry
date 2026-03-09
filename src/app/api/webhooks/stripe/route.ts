import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'
import { sendOrderConfirmation, sendAdminAlert } from '@/lib/resend'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')!

  let event: any

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    const orderId = session.metadata?.orderId

    if (orderId) {
      const order = await prisma.order.update({
        where: { id: orderId },
        data: { status: 'PAYMENT_RECEIVED' },
        include: { user: true },
      })

      // Send confirmation email
      if (order.user.email) {
        await sendOrderConfirmation({
          to: order.user.email,
          orderId: order.id,
          productName: order.prompt || 'Custom 3D Print',
          total: order.total,
        }).catch(console.error)
      }

      // Dispatch to printer (async, non-blocking)
      fetch(`${process.env.NEXTAUTH_URL}/api/dispatch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
      }).catch(async (err) => {
        await sendAdminAlert({
          subject: `[FabFoundry] Dispatch failed for order ${orderId}`,
          message: `Failed to dispatch order ${orderId}: ${err.message}. Manual review required.`,
        })
      })
    }
  }

  return NextResponse.json({ received: true })
}
