const MESHY_API_KEY = process.env.MESHY_API_KEY!
const MESHY_BASE = 'https://api.meshy.ai'

export interface MeshyTask {
  id: string
  status: 'PENDING' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'EXPIRED'
  model_urls?: {
    glb?: string
    fbx?: string
    obj?: string
    mtl?: string
    usdz?: string
  }
  thumbnail_url?: string
  progress?: number
  task_error?: { message: string }
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function meshyFetch(path: string, options?: RequestInit): Promise<Response> {
  const res = await fetch(`${MESHY_BASE}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${MESHY_API_KEY}`,
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
  })
  return res
}

export async function createTextTo3DTask(prompt: string): Promise<string> {
  let lastError: Error | null = null
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await meshyFetch('/v2/text-to-3d', {
        method: 'POST',
        body: JSON.stringify({
          mode: 'preview',
          prompt,
          art_style: 'realistic',
        }),
      })
      if (!res.ok) throw new Error(`Meshy API error: ${res.status}`)
      const data = await res.json()
      return data.result
    } catch (err) {
      lastError = err as Error
      await sleep(2000 * (attempt + 1))
    }
  }
  throw lastError
}

export async function createImageTo3DTask(imageUrl: string): Promise<string> {
  let lastError: Error | null = null
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await meshyFetch('/v1/image-to-3d', {
        method: 'POST',
        body: JSON.stringify({
          image_url: imageUrl,
          enable_pbr: true,
        }),
      })
      if (!res.ok) throw new Error(`Meshy API error: ${res.status}`)
      const data = await res.json()
      return data.result
    } catch (err) {
      lastError = err as Error
      await sleep(2000 * (attempt + 1))
    }
  }
  throw lastError
}

export async function pollTaskUntilComplete(
  taskId: string,
  endpoint: 'text-to-3d' | 'image-to-3d'
): Promise<MeshyTask> {
  const path = endpoint === 'text-to-3d' ? `/v2/text-to-3d/${taskId}` : `/v1/image-to-3d/${taskId}`

  for (let i = 0; i < 100; i++) {
    const res = await meshyFetch(path)
    if (!res.ok) throw new Error(`Meshy poll error: ${res.status}`)
    const task: MeshyTask = await res.json()

    if (task.status === 'SUCCEEDED') return task
    if (task.status === 'FAILED' || task.status === 'EXPIRED') {
      throw new Error(task.task_error?.message || 'Task failed')
    }
    await sleep(3000)
  }
  throw new Error('Task polling timeout')
}
