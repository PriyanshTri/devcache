import Stripe from 'stripe'

export const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY ??
    (process.env.NEXT_PUBLIC_DEMO_MODE === 'true' ? 'sk_test_demo_mode_placeholder' : ''),
  {
  typescript: true,
})
