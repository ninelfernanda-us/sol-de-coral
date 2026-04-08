import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { getPayload } from 'payload'
import config from '../../../../../payload.config'

export async function POST(request: NextRequest) {
  // Check Stripe key
  const stripeKey = process.env.STRIPE_SECRET_KEY
  if (!stripeKey) {
    return NextResponse.json(
      { error: 'Stripe no está configurado. Añade STRIPE_SECRET_KEY a .env.local' },
      { status: 500 }
    )
  }

  const stripe = new Stripe(stripeKey, {
    apiVersion: '2025-01-27.acacia',
  })

  try {
    const { pieceId } = await request.json()

    if (!pieceId) {
      return NextResponse.json({ error: 'pieceId requerido' }, { status: 400 })
    }

    // Fetch piece from Payload
    const payload = await getPayload({ config })
    const piece = await payload.findByID({
      collection: 'pieces',
      id: pieceId,
      depth: 0,
    })

    if (!piece) {
      return NextResponse.json({ error: 'Pieza no encontrada' }, { status: 404 })
    }

    if (piece.status !== 'available') {
      return NextResponse.json({ error: 'Esta pieza ya no está disponible' }, { status: 400 })
    }

    const origin = request.headers.get('origin') || process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'

    // Create Stripe Checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: piece.title,
              description: piece.shortDescription
                ? `${piece.shortDescription} — Hecho a mano en Puerto Rico`
                : 'Pieza artesanal hecha a mano en Puerto Rico · Sol De Coral',
              metadata: {
                pieceId: pieceId.toString(),
                category: piece.category || '',
              },
            },
            unit_amount: Math.round(Number(piece.price) * 100),
          },
          quantity: 1,
        },
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Envío — Puerto Rico (USPS con rastreo)',
            },
            unit_amount: 500, // $5.00
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/exito?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/tienda`,
      metadata: {
        pieceId: pieceId.toString(),
        pieceTitle: piece.title,
      },
      shipping_address_collection: {
        allowed_countries: ['US'], // Puerto Rico is US territory
      },
      custom_text: {
        submit: {
          message: 'Tu pieza será enviada con USPS a Puerto Rico en 3–5 días hábiles.',
        },
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (err: any) {
    console.error('Stripe checkout error:', err)
    return NextResponse.json(
      { error: err.message || 'Error al crear la sesión de pago' },
      { status: 500 }
    )
  }
}
