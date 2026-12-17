# Next.js 16 Migration Plan

## Applicable changes

- Upgrade Next.js to stable 16.5.2, React and React DOM to 19.3.1, compatible ESLint configuration, and React type packages.
- Replace the removed `next lint` command with the ESLint CLI.
- Review App Router synchronous `params` and `searchParams` usage, metadata, route handlers, static params, and generated metadata during type/build verification.
- Retain current image configuration, headers, Tailwind/PostCSS v3 setup, App Router structure, and server-side API boundaries unless migration errors require changes.

## Not applicable

- No Pages Router or middleware files are present.
- No custom Webpack configuration is present.
- No `cookies()`, `headers()`, or `draftMode()` call sites were found in the existing application code.

## Validation

Run npm ci, type checking, ESLint CLI, repository tests, production build, production-browser route tests, and dependency audits. Do not enable experimental features or deploy.
