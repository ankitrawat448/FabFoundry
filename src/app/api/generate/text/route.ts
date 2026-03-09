import { NextRequest, NextResponse } from 'next/server'
import { createTextTo3DTask, pollTaskUntilComplete } from '@/lib/meshy'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    const { prompt } = await req.json()

    if (!prompt || prompt.trim().length < 3) {
      return NextResponse.json({ error: 'Prompt too short' }, { status: 400 })
    }

    const taskId = await createTextTo3DTask(prompt)
    const task = await pollTaskUntilComplete(taskId, 'text-to-3d')

    const modelUrl = task.model_urls?.glb || ''
    const thumbnail = task.thumbnail_url || ''

    // Save to user's saved models if logged in
    if (session?.user) {
      const userId = (session.user as any).id
      await prisma.savedModel.create({
        data: {
          userId,
          prompt,
          modelUrl,
          thumbnail,
        },
      })
    }

    return NextResponse.json({ modelUrl, taskId, thumbnail })
  } catch (error: any) {
    console.error('Text-to-3D error:', error)
    return NextResponse.json(
      { error: error.message || 'Generation failed' },
      { status: 500 }
    )
  }
}
