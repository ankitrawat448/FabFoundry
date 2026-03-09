import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function createCheckoutSession(params: {
  orderId: string
  total: number
  productName: string
  successUrl: string
  cancelUrl: string
  customerEmail?: string
}) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'gbp',
          product_data: {
            name: params.productName,
            description: 'Custom 3D printed item from FabFoundry',
          },
          unit_amount: Math.round(params.total * 100),
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    customer_email: params.customerEmail,
    metadata: {
      orderId: params.orderId,
    },
  })
  return session
}
