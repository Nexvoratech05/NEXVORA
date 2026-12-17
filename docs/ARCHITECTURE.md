# Architecture

## Application

The site uses Next.js 14 App Router with TypeScript and Tailwind CSS. Server-rendered pages live in `src/app`; interactive UI is isolated to client components such as navigation, forms, filters, consent controls, and the demo centre.

## Content

- `src/content/site.ts`: company details, founders, services, portfolio, technology directory, and insights.
- `src/content/industries.ts`: typed data for industry landing pages.

## Integrations

- `src/app/api/contact`, `api/inquiries`, and `api/quote`: validated lead endpoints.
- `src/lib/server/email.ts`: optional Resend email transport.
- `src/lib/server/turnstile.ts`: optional Cloudflare Turnstile verification.
- `src/lib/server/rate-limit.ts`: request limiting support.

## Public routes

`/services`, `/projects`, `/demos`, `/industries`, `/insights`, `/about`, `/team`, `/contact`, and `/start-a-project` are public. Dynamic service, project, insight, and industry routes are statically generated from typed content.
