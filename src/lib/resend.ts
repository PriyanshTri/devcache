import { Resend } from 'resend'

export const resend = new Resend(
  process.env.RESEND_API_KEY ??
    (process.env.NEXT_PUBLIC_DEMO_MODE === 'true' ? 're_demo_mode_placeholder' : undefined)
)
