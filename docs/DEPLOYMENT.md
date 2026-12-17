# Deployment

1. Set production environment variables in the hosting provider.
2. Run `npm ci`, `npm run type-check`, `npm run build`, and `npm run test` in CI.
3. Confirm the production domain is owned and set `NEXT_PUBLIC_SITE_URL` accordingly.
4. Verify contact delivery, Turnstile behavior, security headers, sitemap, and robots after deployment.

Vercel is compatible with this Next.js application. No production deployment was performed by this implementation.
