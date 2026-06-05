import { NextRequest, NextResponse } from 'next/server';
import { createCheckoutSession, formatLineItemsForStripe } from '@/lib/stripe';
import { logCheckoutAttempt } from '@/lib/observability';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { cart } = body;
    
    if (!cart || !Array.isArray(cart)) {
      return NextResponse.json(
        { error: 'Cart is required' },
        { status: 400 }
      );
    }

    if (cart.length === 0) {
      return NextResponse.json(
        { error: 'Cart cannot be empty' },
        { status: 400 }
      );
    }
    
    const lineItems = formatLineItemsForStripe(cart);
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || request.nextUrl.origin;
    const { url } = await createCheckoutSession(lineItems, appUrl);
    
    logCheckoutAttempt(true);
    
    return NextResponse.json({ url });
  } catch (error) {
    console.error('Checkout API error:', error);
    logCheckoutAttempt(false);
    
    return NextResponse.json(
      { error: 'An error occurred while creating checkout session' },
      { status: 500 }
    );
  }
}
