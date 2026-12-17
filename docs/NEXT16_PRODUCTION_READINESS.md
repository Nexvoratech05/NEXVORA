# Next.js 16 Production Readiness

Application migration verification is complete: clean install, audits, type checking, linting, production build, repository tests, and production-browser tests all passed.

Before deployment, set `NEXVORA_TRUSTED_PROXY` only when the selected proxy strips and overwrites inbound forwarding headers. Configure the existing email, Turnstile, analytics, Redis/KV, and public site URL environment values. Complete the recorded Lighthouse mobile and desktop assessment.
