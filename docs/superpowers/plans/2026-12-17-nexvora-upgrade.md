# NEXVORA Website Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve the NEXVORA public site into a credible, accessible, lead-focused technology company website without fictional claims or disruption to existing routes.

**Architecture:** Retain the Next.js App Router and the typed `src/content/site.ts` content model. Add public pages and reusable client-side interactive components only where browser state is necessary; keep marketing pages server-rendered and data-driven.

**Tech Stack:** Next.js 14 App Router, React 18, TypeScript, Tailwind CSS, Lucide, React Hook Form, Zod.

**Spec:** `C:\Users\Owais Ahmad\.codex\attachments\8db93ab4-7ad4-49a4-8815-e52b513498ed\Pasted text.txt`

## Global Constraints

- Preserve the existing navy, cyan, blue, and white identity and all existing public routes.
- Preserve verified business data and never fabricate clients, results, testimonials, partnerships, or credentials.
- Keep external integrations optional and safe when credentials are not configured.
- Use strict TypeScript and avoid new dependencies unless essential.
- Do not deploy or send real customer email without explicit approval.

## Review Focus

- Keyboard users can operate all menus, filters, dialogs, and demo controls, including Escape handling.
- All simulated demo output is visibly labelled as synthetic and performs no external action.
- Portfolio classifications and claims remain evidence-based and do not imply a client deployment.
- Every new navigation link resolves and mobile layouts avoid horizontal overflow.
- Public data submitted to forms is validated server-side and no secrets are rendered in client code.

---

### Task 1: Audit and delivery documentation

**Files:**
- Create: `docs/INITIAL_AUDIT.md`, `docs/IMPLEMENTATION_PROGRESS.md`
- Modify: `README.md`, `.env.example`

- [ ] Document existing architecture, verified baseline, risks, and configuration gaps.
- [ ] Record progress and completion status after each implementation phase.
- [ ] Verify: `npm run type-check` and `npm run build`.

### Task 2: Conversion copy and information architecture

**Files:**
- Modify: `src/app/page.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/content/site.ts`

- [ ] Replace unsupported or technical-first labels with business-focused copy.
- [ ] Add only working destinations to desktop and mobile navigation.
- [ ] Verify navigation links and homepage headings in the production build.

### Task 3: Portfolio credibility and discovery

**Files:**
- Modify: `src/content/site.ts`, `src/components/ProjectFilters.tsx`, `src/app/projects/page.tsx`, `src/app/projects/[slug]/page.tsx`

- [ ] Preserve all projects and classify them accurately.
- [ ] Add keyword search, result count, technology and classification filters with URL-backed state.
- [ ] Replace unverified performance language with objectives or demonstrated capabilities.
- [ ] Verify a filtered portfolio URL renders a matching empty state or result list.

### Task 4: Demo centre

**Files:**
- Create: `src/app/demos/page.tsx`, `src/components/DemoCentre.tsx`
- Modify: `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/app/sitemap.ts`

- [ ] Build local, labelled synthetic demos for QA, data pipelines, document retrieval, attendance, and workflow automation.
- [ ] Provide reset controls and a working consultation CTA for each demo.
- [ ] Verify demo controls using keyboard and `npm run type-check`.

### Task 5: Industry pages

**Files:**
- Create: `src/app/industries/page.tsx`, `src/app/industries/[slug]/page.tsx`
- Modify: `src/content/site.ts`, `src/app/sitemap.ts`

- [ ] Add data-driven landing pages for the eight requested industries with distinct content.
- [ ] Link relevant existing services and case studies without making client claims.
- [ ] Verify generated routes and unknown-industry 404 behavior.

### Task 6: SEO, accessibility, and final documentation

**Files:**
- Modify: relevant metadata, sitemap, robots, and interactive components
- Create: `docs/IMPLEMENTATION_REPORT.md`, `docs/ARCHITECTURE.md`, `docs/ENVIRONMENT_SETUP.md`, `docs/TESTING_REPORT.md`, `docs/PRODUCTION_CHECKLIST.md`, `docs/MISSING_BUSINESS_ASSETS.md`

- [ ] Add appropriate metadata and structured data for new public pages.
- [ ] Verify keyboard behavior, visible focus styles, production build, and repository verification suite.
- [ ] Document any external configuration and manual visual testing still required.
