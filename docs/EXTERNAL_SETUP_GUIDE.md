# External Setup Guide

## Resend email delivery

- **Why:** Sends founder notifications and customer acknowledgement emails for contact and project forms.
- **Required:** Optional for local development; required for real production email.
- **Official site:** https://resend.com
- **Variables:** `RESEND_API_KEY`, `CONTACT_RECEIVER_EMAIL`, `EMAIL_FROM`.
- **Vercel:** Project → Settings → Environment Variables; add the variables for Production.
- **Test:** Submit a controlled form after configuring a verified sender domain and confirm founder and customer receipts.
- **Without it:** The application records the lead through its configured storage fallback and logs that email dispatch was skipped or failed.

## Cloudflare Turnstile

- **Why:** Reduces automated form spam.
- **Required:** Optional locally; recommended for production.
- **Official site:** https://www.cloudflare.com/products/turnstile/
- **Variables:** `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`.
- **Vercel:** Add both variables in Project → Settings → Environment Variables.
- **Test:** Submit a valid form and an intentionally invalid/missing token in a controlled environment.
- **Without it:** Production form submissions fail safely with a configuration error instead of claiming success.

## Analytics

- **Why:** Measures approved, non-identifying conversion events after consent.
- **Required:** Optional.
- **Variable:** `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` if Plausible is selected.
- **Test:** Accept optional cookies, trigger a CTA, and inspect only non-identifying event data in the chosen provider.
- **Without it:** Analytics events do not block rendering and no provider event is sent.

## Lead access

- **Why:** Protects the existing `/api/inquiries` lead-read endpoint.
- **Required:** Required before exposing any operational lead-management interface.
- **Variable:** `ADMIN_API_KEY`.
- **Test:** Verify unauthenticated requests receive `401`; verify authorised requests only in a controlled environment.
