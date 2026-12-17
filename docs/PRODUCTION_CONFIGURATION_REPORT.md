# Production Configuration Report

## Implemented

- Vercel-compatible trusted-proxy selection is explicit (`vercel`, `cloudflare`, or controlled reverse proxy).
- Production rate limiting now requires persistent Redis/KV and fails closed if absent or unreachable.
- Environment template now separates required production secrets from optional public integrations.
- All four public forms now submit a Cloudflare Turnstile token to the existing server-side validator when a public site key is configured.
- Sitemap, robots, metadata base, canonical URLs, Open Graph metadata, and JSON-LD are implemented and use `NEXT_PUBLIC_SITE_URL`.

## External configuration blockers

1. Add real Vercel domain and environment values listed in `.env.example`.
2. Configure one persistent Redis/KV provider.
3. Verify a Resend sender domain and run controlled delivery checks.
4. Create a Cloudflare Turnstile widget, add both keys in Vercel, and validate the live domain. The client widget and server validation are implemented.
5. Choose an analytics provider and enable it only after consent-policy review.
6. Run Lighthouse against the deployed production domain; scores are not available locally in this report.
