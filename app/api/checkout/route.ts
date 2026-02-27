import { NextResponse } from 'next/server';
import Stripe from 'stripe';

let stripeClient: Stripe | null = null;

function getStripe(): Stripe {
  if (!stripeClient) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error('STRIPE_SECRET_KEY environment variable is required');
    }
    // Initialize Stripe with the latest API version
    stripeClient = new Stripe(key, {
      apiVersion: '2026-02-25.clover' as any,
    });
  }
  return stripeClient;
}

export async function POST(req: Request) {
  try {
    const { priceId, tier } = await req.json();
    
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        { error: 'Stripe is not configured. Please add STRIPE_SECRET_KEY to your environment variables.' },
        { status: 500 }
      );
    }

    const stripe = getStripe();
    const appUrl = process.env.APP_URL || 'http://localhost:3000';

    // Map the requested tier to a price amount (in cents)
    let unitAmount = 0;
    if (priceId === 'pro') unitAmount = 4900; // $49.00
    if (priceId === 'sponsor') unitAmount = 19900; // $199.00

    if (unitAmount === 0) {
      return NextResponse.json({ error: 'Invalid package selected' }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${tier} Package`,
              description: `Open Claw Directory - ${tier} Listing Placement`,
            },
            unit_amount: unitAmount,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/pricing`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error('Stripe checkout error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
