# Initial Website Audit

Date: 17 December 2026

## Current architecture

NEXVORA is a Next.js 14 App Router site using TypeScript, Tailwind CSS, Lucide icons, React Hook Form, Zod, static typed content in `src/content/site.ts`, and server-side API routes for contact, enquiry, and quote submission. It includes optional Resend email, Cloudflare Turnstile, rate limiting, CSP, sitemap, robots, manifest, and JSON-LD support.

## Verified baseline

- `npm run type-check` passed.
- `npm run build` passed.
- `npm run test` passed all 17 repository verification checks.
- Existing public routes, project images, founder images, sitemap, robots, and API-route checks were present in the production build.

## Findings and priorities

1. **Content and conversion language:** Some homepage wording is technical-first or unnecessarily defensive. Replace it with clear business language while retaining truthful claims.
2. **Information architecture:** The site has services, work, and insights, but no public demo centre or dedicated industry routes requested by the specification.
3. **Portfolio discovery:** Existing portfolio pages are data-driven and credible but need keyword search, technology/classification filtering, result counts, and more transparent wording for demonstration projects.
4. **Documentation:** No `docs/` directory existed. Setup, architecture, testing, configuration, and production-readiness notes need to be added.
5. **External configuration:** Email delivery, Turnstile, analytics, and a final production domain require environment variables and cannot be verified without credentials.
6. **Visual and accessibility QA:** Automated checks are available, but browser-assisted review at the requested viewport range remains a manual verification task.

## Implementation priorities

- Priority 0: Preserve current build and contact functionality; do not expose credentials.
- Priority 1: Improve homepage copy, navigation, portfolio discovery, accessibility, and SEO.
- Priority 2: Add the requested demo centre and industry landing pages using local synthetic data only.
- Priority 3: Document configuration and manual verification items clearly.
