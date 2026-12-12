export type EmailPayload = {
  to: string
  subject: string
  html: string
}

export async function sendTransactionalEmail(payload: EmailPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.EMAIL_FROM || 'ELMOURE <care@elmoure.com>'

  if (!apiKey) {
    console.info('[ELMOURE Email Preview]', {
      from,
      to: payload.to,
      subject: payload.subject,
    })
    return false
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [payload.to],
        subject: payload.subject,
        html: payload.html,
      }),
    })
    return res.ok
  } catch (err) {
    console.error('[ELMOURE Email Error]', err)
    return false
  }
}

export function buildOrderConfirmationEmail(params: {
  orderNumber: string
  firstName: string
  grandTotalFormatted: string
  paymentMethod: string
}): string {
  return `
    <div style="font-family: Georgia, serif; color: #111111; max-width: 560px; margin: 0 auto; padding: 32px 20px;">
      <h1 style="letter-spacing: 0.3em; font-weight: 500; font-size: 22px; text-align: center; margin-bottom: 8px;">ELMOURE</h1>
      <div style="border-top: 1px solid #e5e5e5; margin: 20px 0;"></div>
      <p style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.6;">
        Dear ${params.firstName},
      </p>
      <p style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.6;">
        Thank you for your order. Our atelier is preparing your handcrafted pieces for dispatch.
      </p>
      <div style="background: #f5f5f5; padding: 16px; margin: 24px 0; font-family: Helvetica, Arial, sans-serif; font-size: 13px;">
        <p style="margin: 0 0 8px;"><strong>Order Number:</strong> ${params.orderNumber}</p>
        <p style="margin: 0 0 8px;"><strong>Payment Method:</strong> ${params.paymentMethod.toUpperCase()}</p>
        <p style="margin: 0;"><strong>Total:</strong> ${params.grandTotalFormatted}</p>
      </div>
      <p style="font-family: Helvetica, Arial, sans-serif; font-size: 12px; color: #6b6b6b;">
        Complimentary shipping and returns. If you need assistance, reply to care@elmoure.com.
      </p>
    </div>
  `
}
