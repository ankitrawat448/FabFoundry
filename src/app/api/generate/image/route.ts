import { NextRequest, NextResponse } from 'next/server'
import { createImageTo3DTask, pollTaskUntilComplete } from '@/lib/meshy'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('image') as File | null

    if (!file) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 })
    }

    // In production: upload to S3/Cloudflare R2 and get URL
    // For now, convert to base64 data URL (Meshy may accept this)
    const buffer = Buffer.from(await file.arrayBuffer())
    const base64 = buffer.toString('base64')
    const imageUrl = `data:${file.type};base64,${base64}`

    const taskId = await createImageTo3DTask(imageUrl)
    const task = await pollTaskUntilComplete(taskId, 'image-to-3d')

    const modelUrl = task.model_urls?.glb || ''
    const thumbnail = task.thumbnail_url || ''

    return NextResponse.json({ modelUrl, taskId, thumbnail })
  } catch (error: any) {
    console.error('Image-to-3D error:', error)
    return NextResponse.json(
      { error: error.message || 'Generation failed' },
      { status: 500 }
    )
  }
}
