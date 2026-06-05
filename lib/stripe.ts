const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;
const NEXT_PUBLIC_APP_URL = process.env.NEXT_PUBLIC_APP_URL;

export function isStripeConfigured(): boolean {
  return !!STRIPE_SECRET_KEY && STRIPE_SECRET_KEY !== 'sk_test_xxx';
}

export async function createCheckoutSession(lineItems: any[], appUrl: string = NEXT_PUBLIC_APP_URL || 'http://localhost:3000') {
  if (!isStripeConfigured()) {
    return { url: `${appUrl}/success?mock=true` };
  }
  
  try {
    const stripe = require('stripe')(STRIPE_SECRET_KEY);
    
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/cancel`,
    });
    
    return { url: session.url };
  } catch (error) {
    console.error('Stripe error:', error);
    return { url: `${appUrl}/success?mock=true` };
  }
}

export function formatLineItemsForStripe(cartItems: any[]) {
  return cartItems.map(item => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.product.name,
        images: [item.product.image],
      },
      unit_amount: Math.round(item.product.price * 100),
    },
    quantity: item.quantity,
  }));
}
