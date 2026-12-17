# Vercel Production Deployment Guide

## Before deployment

1. In Vercel, import this repository and use the detected Next.js preset. Keep the default `npm run build` command and Node 20.9+ runtime.
2. Add the production domain, then set `NEXT_PUBLIC_SITE_URL` to its HTTPS origin without a trailing slash. Public variables are embedded at build time, so redeploy after changing them.
3. Add `ADMIN_API_KEY`, `RESEND_API_KEY`, `CONTACT_RECEIVER_EMAIL`, `EMAIL_FROM`, one Redis/KV credential pair, and `NEXVORA_TRUSTED_PROXY=vercel` to the Production environment. Do not add secret values to source control.
4. If Cloudflare proxies the domain before Vercel, set `NEXVORA_TRUSTED_PROXY=cloudflare`; otherwise retain `vercel`.

## External services

### Resend

1. Verify the sending domain in Resend and publish the provided DNS records.
2. Set `EMAIL_FROM` to an address on that verified domain and set the API key and recipient in Vercel.
3. After deployment, submit one controlled contact and one quote form; confirm founder notification and requester receipt.

### Redis/KV

1. Create Upstash Redis or Vercel KV.
2. Copy one provider's REST URL/token pair to Vercel Production variables.
3. Redeploy and submit six controlled requests from one IP; the sixth must receive rate limiting. Without the pair, production submissions deliberately fail closed.

### Cloudflare Turnstile

All public forms render the shared widget when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is configured and submit its token to the server verifier. Create a Turnstile managed widget for the production domain, add the site key and secret in Vercel, redeploy (the public key is build-time), then validate valid, expired, invalid, and missing-token submissions.

## Post-deployment checks

Validate `/sitemap.xml`, `/robots.txt`, canonical metadata, JSON-LD, `/api/inquiries` authorization, security headers, form delivery, and social previews on the actual domain. Run Lighthouse mobile and desktop against the deployed domain before launch.
