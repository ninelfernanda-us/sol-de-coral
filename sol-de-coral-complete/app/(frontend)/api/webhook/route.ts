import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { getPayload } from 'payload'
import config from '../../../../../payload.config'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  const stripeKey = process.env.STRIPE_SECRET_KEY
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

  if (!stripeKey || !webhookSecret) {
    return NextResponse.json({ error: 'Stripe no configurado' }, { status: 500 })
  }

  const stripe = new Stripe(stripeKey, { apiVersion: '2025-01-27.acacia' })

  const body = await request.text()
  const signature = request.headers.get('stripe-signature') ?? ''

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
  } catch (err: any) {
    console.error('Webhook signature error:', err.message)
    return NextResponse.json({ error: `Webhook error: ${err.message}` }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const pieceId = session.metadata?.pieceId
    const pieceTitle = session.metadata?.pieceTitle ?? ''

    if (!pieceId) {
      return NextResponse.json({ received: true })
    }

    try {
      const payload = await getPayload({ config })

      // Mark piece as sold
      await payload.update({
        collection: 'pieces',
        id: pieceId,
        data: {
          status: 'sold',
          soldQuantity: 1,
        },
      })

      // Get shipping address from Stripe
      const shipping = session.shipping_details

      // Generate order number
      const orderNumber = `SDC-${Date.now()}`

      // Create order record
      await payload.create({
        collection: 'orders',
        data: {
          orderNumber,
          customerName: shipping?.name ?? session.customer_details?.name ?? 'Cliente',
          customerEmail: session.customer_details?.email ?? '',
          piece: pieceId,
          pieceTitle,
          total: (session.amount_total ?? 0) / 100,
          shippingCost: 5,
          status: 'paid',
          stripeSessionId: session.id,
          stripePaymentIntentId:
            typeof session.payment_intent === 'string' ? session.payment_intent : '',
          shippingAddress: {
            line1: shipping?.address?.line1 ?? '',
            line2: shipping?.address?.line2 ?? '',
            city: shipping?.address?.city ?? '',
            state: shipping?.address?.state ?? '',
            zip: shipping?.address?.postal_code ?? '',
          },
        },
      })

      console.log(`✅ Order ${orderNumber} created — Piece ${pieceId} marked as sold`)
    } catch (err) {
      console.error('Webhook processing error:', err)
      return NextResponse.json({ error: 'Error processing order' }, { status: 500 })
    }
  }

  return NextResponse.json({ received: true })
}
