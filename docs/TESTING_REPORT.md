# Testing Report

Date: 17 December 2026

- `npm run type-check`: passed.
- `npm run build`: passed; generated 73 static pages.
- `npm run test`: passed 18 of 18 checks.
- Local route smoke checks returned HTTP 200 for `/`, `/demos`, `/industries`, `/industries/bpo`, and a filtered `/projects` URL.

The automated suite covers core routes, public assets, case studies, metadata output, legal wording, navigation destinations, the demo centre, industry routes, and API route configuration.

Manual browser review across all requested viewport sizes, email delivery with real provider credentials, and third-party accessibility/Lighthouse audits remain manual verification tasks. Browser automation was not available in this session.
