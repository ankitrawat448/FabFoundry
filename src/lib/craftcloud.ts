const CRAFTCLOUD_API_KEY = process.env.CRAFTCLOUD_API_KEY!
const CRAFTCLOUD_BASE = 'https://api.craftcloud3d.com/v1'

export interface DispatchResult {
  orderId: string
  trackingNumber: string
  carrier: string
  estimatedDelivery: string
}

export async function dispatchPrint(params: {
  modelUrl: string
  material: string
  colour: string
  size: string
  quantity: number
  shippingAddress: {
    name: string
    line1: string
    city: string
    postcode: string
    country: string
  }
}): Promise<DispatchResult> {
  const res = await fetch(`${CRAFTCLOUD_BASE}/orders`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${CRAFTCLOUD_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model_url: params.modelUrl,
      material: params.material.toLowerCase(),
      color: params.colour,
      scale: params.size === 'Small' ? 0.75 : params.size === 'Large' ? 1.5 : 1.0,
      quantity: params.quantity,
      shipping_address: params.shippingAddress,
    }),
  })

  if (!res.ok) {
    const error = await res.text()
    throw new Error(`Craftcloud dispatch failed: ${error}`)
  }

  const data = await res.json()
  return {
    orderId: data.id,
    trackingNumber: data.tracking_number || 'PENDING',
    carrier: data.carrier || 'Royal Mail',
    estimatedDelivery: data.estimated_delivery || new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
  }
}
