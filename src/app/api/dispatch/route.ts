import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendAdminAlert } from '@/lib/resend'

export async function POST(req: NextRequest) {
  try {
    const { orderId } = await req.json()

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { user: true },
    })

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    await prisma.order.update({
      where: { id: orderId },
      data: { status: 'SENT_TO_PRINTER' },
    })

    // In production: call Craftcloud API here
    // For now, simulate with a mock tracking number
    const mockTracking = `FF${Date.now().toString(36).toUpperCase()}`

    await prisma.order.update({
      where: { id: orderId },
      data: {
        trackingNumber: mockTracking,
        carrier: 'Royal Mail',
        status: 'PRINTING',
      },
    })

    return NextResponse.json({ success: true, trackingNumber: mockTracking })
  } catch (error: any) {
    console.error('Dispatch error:', error)
    await sendAdminAlert({
      subject: '[FabFoundry] Dispatch error',
      message: `Dispatch failed: ${error.message}`,
    }).catch(console.error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
