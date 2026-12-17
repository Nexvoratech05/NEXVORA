# Performance Report

## Measured run

Date: 17 December 2026

Command: `npx lighthouse http://127.0.0.1:3001/ --output=json --output-path=artifacts/lighthouse/home-mobile.json --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new"`

The report is saved at `artifacts/lighthouse/home-mobile.json`.

| Category | Result |
| --- | --- |
| Accessibility | 97 / 100 |
| SEO | 92 / 100 |
| Performance | Unavailable in this local report |
| Best Practices | Unavailable in this local report |

The unavailable categories are represented as `null` by Lighthouse in this environment and are not treated as passing results. A repeat run in CI or on a clean production-preview environment is required before making performance claims.

## Implemented performance measures

- Static route generation for public marketing pages.
- Next.js AVIF/WebP image configuration.
- Responsive image size configuration.
- Font loading through Next.js font handling.
- Route-level code splitting and reduced-motion support.

## Required follow-up

- Run Lighthouse mobile and desktop against all listed target routes in a clean CI or preview environment.
- Investigate the local Lighthouse category failure before accepting Performance or Best Practices targets.
