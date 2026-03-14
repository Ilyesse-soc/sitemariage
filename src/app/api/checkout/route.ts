import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
})

export async function POST(req: NextRequest) {
  try {
    const { items } = await req.json()

    const lineItems = items.map((item: {
      name: string
      price: number
      quantity: number
      prenom1: string
      prenom2: string
      texte: string
      couleurEcriture: string
    }) => ({
      price_data: {
        currency: 'eur',
        unit_amount: Math.round(item.price * 100),
        product_data: {
          name: `Porte Alliances Miroir — ${item.prenom1} & ${item.prenom2}`,
          description: `Texte : "${item.texte}" · Écriture ${item.couleurEcriture}`,
          images: [],
        },
      },
      quantity: item.quantity,
    }))

    // Frais de livraison si < 60€
    const total = items.reduce((sum: number, item: { price: number; quantity: number }) =>
      sum + item.price * item.quantity, 0)

    if (total < 60) {
      lineItems.push({
        price_data: {
          currency: 'eur',
          unit_amount: 490,
          product_data: {
            name: 'Livraison',
            description: 'France métropolitaine · 5-7 jours ouvrés',
          },
        },
        quantity: 1,
      })
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      locale: 'fr',
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout`,
      shipping_address_collection: {
        allowed_countries: ['FR', 'BE', 'CH', 'LU', 'DE', 'ES', 'IT', 'NL', 'PT'],
      },
      metadata: {
        order_details: JSON.stringify(items.map((i: { prenom1: string; prenom2: string; texte: string }) => ({
          prenom1: i.prenom1,
          prenom2: i.prenom2,
          texte: i.texte,
        }))),
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('Stripe error:', error)
    return NextResponse.json({ error: 'Stripe session creation failed' }, { status: 500 })
  }
}
