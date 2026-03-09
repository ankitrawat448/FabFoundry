import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    const body = await req.json()

    const { prompt, material, colour, size, quantity, modelUrl } = body

    if (!material || !colour || !size) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Calculate pricing
    const sizeMultiplier = size === 'Small' ? 0.75 : size === 'Large' ? 1.75 : 1.0
    const materialUpcharge = material === 'Resin' ? 8 : material === 'PETG' ? 3 : 0
    const basePrint = size === 'Small' ? 12 : size === 'Large' ? 32 : 20
    const platformFee = (basePrint + materialUpcharge) * 0.15
    const unitCost = (basePrint + materialUpcharge + platformFee) * sizeMultiplier
    const subtotal = parseFloat((unitCost * (quantity || 1)).toFixed(2))
    const shipping = subtotal > 50 ? 0 : 4.99
    const total = parseFloat((subtotal + shipping).toFixed(2))

    // If user is not logged in, create a guest order linked to a placeholder
    const userId = (session?.user as any)?.id

    if (!userId) {
      // For demo: return a mock order ID for unauthenticated users
      return NextResponse.json({
        id: `demo_${Date.now()}`,
        subtotal,
        shipping,
        total,
      })
    }

    const order = await prisma.order.create({
      data: {
        userId,
        prompt: prompt || null,
        modelUrl: modelUrl || null,
        material,
        colour,
        size,
        quantity: quantity || 1,
        subtotal,
        shipping,
        total,
        status: 'PENDING',
      },
    })

    return NextResponse.json(order)
  } catch (error: any) {
    console.error('Order creation error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
