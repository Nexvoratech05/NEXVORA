# Environment Setup

1. Install Node.js 18 or newer.
2. Run `npm ci`.
3. Copy `.env.example` to `.env.local`.
4. Run `npm run dev` and open `http://localhost:3000`.

## Variables

- `NEXT_PUBLIC_SITE_URL`: final public URL; use a local URL during development.
- `RESEND_API_KEY`, `CONTACT_RECEIVER_EMAIL`, `EMAIL_FROM`: optional email delivery.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`: optional bot protection.
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`: optional analytics domain.
- Upstash or Vercel KV variables: optional distributed rate-limit storage.

Do not commit `.env.local` or real credentials.
