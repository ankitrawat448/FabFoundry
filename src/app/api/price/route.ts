import { NextRequest, NextResponse } from 'next/server'
import { sliceModel } from '@/lib/slicer'

export async function POST(req: NextRequest) {
  try {
    const { modelUrl, material, size } = await req.json()

    if (!modelUrl || !material || !size) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const result = await sliceModel({ modelUrl, material, size })
    return NextResponse.json(result)
  } catch (error: any) {
    console.error('Pricing error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
