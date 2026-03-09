import { Resend } from 'resend'

function getResend() {
  return new Resend(process.env.RESEND_API_KEY || 'placeholder')
}

export async function sendOrderConfirmation(params: {
  to: string
  orderId: string
  productName: string
  total: number
}) {
  await getResend().emails.send({
    from: 'FabFoundry <orders@fabfoundry.co.uk>',
    to: params.to,
    subject: `Order Confirmed — #${params.orderId.slice(-8).toUpperCase()}`,
    html: `
      <div style="font-family: Georgia, serif; background: #0F1A12; color: #F5F0E8; padding: 40px; border-radius: 8px;">
        <h1 style="color: #B8933A; font-size: 28px; margin-bottom: 8px;">FabFoundry</h1>
        <p style="color: #9A9488; margin-bottom: 32px;">Describe it. We fabricate it.</p>
        <h2 style="font-size: 20px; margin-bottom: 16px;">Your order is confirmed!</h2>
        <p>Order ID: <strong style="color: #B8933A;">#${params.orderId.slice(-8).toUpperCase()}</strong></p>
        <p>Item: ${params.productName}</p>
        <p>Total: <strong>£${params.total.toFixed(2)}</strong></p>
        <p style="margin-top: 24px; color: #9A9488;">We'll email you when your model is sent to the printer.</p>
        <a href="${process.env.NEXTAUTH_URL}/order/${params.orderId}"
           style="display: inline-block; margin-top: 24px; padding: 12px 24px; background: #B8933A; color: #0F1A12; text-decoration: none; border-radius: 4px; font-weight: 600;">
          Track Your Order →
        </a>
      </div>
    `,
  })
}

export async function sendAdminAlert(params: {
  subject: string
  message: string
}) {
  await getResend().emails.send({
    from: 'FabFoundry Alerts <alerts@fabfoundry.co.uk>',
    to: 'admin@fabfoundry.co.uk',
    subject: params.subject,
    html: `<p>${params.message}</p>`,
  })
}
