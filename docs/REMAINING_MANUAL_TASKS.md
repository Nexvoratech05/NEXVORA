# Remaining Manual Tasks

1. Configure the final owned domain and `NEXT_PUBLIC_SITE_URL`.
2. Configure and test Resend, a verified sending domain, and Cloudflare Turnstile.
3. Decide analytics provider and consent language before enabling analytics.
4. Supply approved testimonials, client permissions, client logos, project screenshots/videos, source-repository links, booking-calendar URL, and measured outcomes if they should be displayed.
5. Perform an independent production-preview accessibility and Lighthouse review, including the unavailable Lighthouse categories.
6. Do not publish a client portal, database-backed lead dashboard, or multilingual routes until authentication, storage, authorisation, and approved translations are available.
7. Review `npm audit` findings before deployment. The current install reports 12 vulnerabilities, including 2 critical findings; do not apply forced dependency upgrades without compatibility testing.
