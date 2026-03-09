import { NextRequest, NextResponse } from 'next/server'
import { createCheckoutSession } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    const { orderId } = await req.json()

    const order = await prisma.order.findUnique({ where: { id: orderId } })
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000'
    const checkoutSession = await createCheckoutSession({
      orderId,
      total: order.total,
      productName: order.prompt ? `Custom 3D Print: "${order.prompt.slice(0, 50)}"` : 'Custom 3D Print',
      successUrl: `${baseUrl}/order/${orderId}?success=true`,
      cancelUrl: `${baseUrl}/create?cancelled=true`,
      customerEmail: session?.user?.email || undefined,
    })

    await prisma.order.update({
      where: { id: orderId },
      data: { stripeSessionId: checkoutSession.id },
    })

    return NextResponse.json({ url: checkoutSession.url })
  } catch (error: any) {
    console.error('Checkout error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
