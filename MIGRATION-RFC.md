# Migration RFC: Static Site to Next.js 14

Branch: `nextjs-migration`
Date: 2026-05-30
Author: Ravi

---

## Problem

aeclogix.com is a Vercel-hosted static site: 12 hand-tuned HTML marketing pages
plus a vanilla-JS RFP Radar tool backed by three Vercel serverless functions. The
owner wants RFP Radar rebuilt as native Next.js routes (App Router, TypeScript,
Tailwind) so it can gain server-side file parsing, a proper email gate, and
PDF/MD/DOCX export, while the marketing pages remain pixel-stable.

---

## Marketing pages: strategy

**Decision: move all 12 HTML files into `public/` as-is.**

Each marketing page (`index.html`, `about/index.html`, `pricing/index.html`,
`privacy/index.html`, `terms/index.html`, `proof/index.html`, `store/index.html`,
`schedule/index.html`, `reporter/index.html`, `teardown/index.html`,
`coi-checklist/index.html`, `aeccanon-starter-kit/index.html`) is copied verbatim
into `public/`. Next.js serves `public/` files directly, so:

- `https://aeclogix.com/` serves `public/index.html` exactly as before.
- `https://aeclogix.com/pricing` serves `public/pricing/index.html` because Vercel
  (and Next.js) resolve directory paths to their `index.html`.
- Zero JSX conversion. No visual drift. Playwright snapshots require no rebaseline.

Static assets (`/favicon.ico`, `/images/*`, `/downloads/*.pdf`) also live in
`public/` and are served identically.

**The two RFP Radar HTML files (`rfp-radar/index.html`,
`rfp-radar/app/index.html`) are NOT moved to `public/`. They are superseded by
the native Next.js routes at `app/rfp-radar/` described below.**

### URL preservation under Next.js + Vercel

`next.config.ts` sets `trailingSlash: false` and the two permanent redirects
(`/rfp-extractor` and `/rfp-extractor/app`) are declared in `next.config.ts`
under `redirects()`. The `cleanUrls: true` behavior is Vercel-layer and applies
automatically to `public/` files.

`vercel.json` is simplified to remove `cleanUrls`/`trailingSlash`/`redirects`
(Next.js owns those now) and to remove the function `maxDuration` entries for
the old `api/*.js` files, which are replaced by App Router handlers.

---

## Serverless functions: reconciliation

### Current functions

| File | Replacement |
|---|---|
| `api/extract.js` | `app/api/rfp/extract/route.ts` (maxDuration 300) |
| `api/subscribe.js` | `app/api/subscribe/route.ts` (maxDuration 10) |
| `api/email-checklist.js` | `app/api/email-checklist/route.ts` |

The old `api/*.js` files are removed via `git rm` so only the App Router handlers remain. Having both would create undefined routing precedence once `framework=Next.js` is set in Vercel. All behavior is preserved:

- `subscribe.js`: magnet allowlist, `?smoke=1` short-circuit, honeypot,
  rate-limiting, group-ID resolution. The smoke test in `tests/smoke.spec.ts`
  POSTs to `/api/subscribe?smoke=1` which the new route handler still serves.
- `extract.js`: ANTHROPIC_API_KEY (not CLAUDE_API_KEY), model fallback chain,
  forced tool_use. The route.ts version uses the Anthropic SDK from the reference
  implementation but keeps the same wire format.
- `email-checklist.js`: all rendering logic ported verbatim.

### RFP Radar native routes

The tool implements the same proven flow as the original static site: the
landing page captures the email via `/api/subscribe` (with `?email=` redirect),
and the tool itself gates display client-side only. No cross-request server state.

| Route | Purpose |
|---|---|
| `/rfp-radar` | Landing page (orange/black brand, Rajdhani/DM Sans/DM Mono) |
| `/rfp-radar/app` | Tool page: upload/paste, extract, email gate (client-side), results, export |
| `/api/rfp/extract` | Server-side PDF/DOCX parse + Claude extraction, returns full checklist + projectInfo directly |
| `/api/rfp/export` | PDF/MD/DOCX generation |

`/api/rfp/leads` and `/api/rfp/checklist` are NOT present. The original site
did not have a server-side token gate: `/api/extract` returned the full checklist,
the page gated display client-side, and the checklist was emailed via
`/api/email-checklist`. The ported routes match that behavior exactly.

`lib/session-store.ts` does not exist. An in-memory Map keyed by token across
three separate serverless invocations would fail intermittently on Vercel because
each request can hit a different ephemeral instance.

The orange/black brand (`#f79546` on `#0e0e0e`, Rajdhani/DM Sans/DM Mono) is
taken from the existing `rfp-radar/*.html` files, not from the reference app's
green/gold theme.

The existing `/api/subscribe` and `/api/email-checklist` routes continue to serve
all marketing pages that call them (proof, coi-checklist, aeccanon-starter-kit,
rfp-radar landing).

---

## Vercel dashboard changes required at cutover (owner action)

**Do these in the Vercel dashboard for the `aeclogix-website` project before or
immediately after merging `nextjs-migration` to `main`:**

1. **Framework Preset**: change from "Other" (currently: none, static site) to
   **Next.js**.
2. **Root Directory**: leave blank (or confirm it is `.` / empty). The repo root
   is the Next.js project root.
3. **Build Command**: leave as Vercel default (`next build`). Do not override.
4. **Output Directory**: leave as Vercel default (`.next`). Do not override.
5. **Node.js Version**: confirm **20.x** or **22.x**. The CI workflow uses 20.
   Node 24.x is not yet an LTS Vercel preset; stay on 20 unless Vercel offers it.
6. **Environment variables**: already set (`ANTHROPIC_API_KEY`, `MAILERLITE_API_KEY`,
   `MAILERLITE_GROUP_ID`, optional `MAILERLITE_STARTER_KIT_GROUP_ID`,
   `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, optional `CLAUDE_MODEL`). Confirm none
   are missing. `CLAUDE_MODEL` overrides the default fallback chain
   (`claude-sonnet-4-6` -> `claude-sonnet-4-5` -> `claude-3-5-sonnet-latest`).
7. **`vercel.json` function maxDuration**: the new `vercel.json` is stripped of
   legacy function config. Function durations for App Router handlers are set via
   `export const maxDuration = N` in each route file. Confirm no Vercel dashboard
   overrides conflict.

No other dashboard changes are required.

---

## Deploy-guard and Playwright

The deploy-guard workflow fires on push to `main` only. It is unaffected by this
branch. No changes to `deploy-guard.yml` or `asset-check.yml`.

The smoke spec (`tests/smoke.spec.ts`) tests these paths:

- `/` and `/pricing` and `/coi-checklist` and `/reporter`: these are now served
  from `public/` verbatim. HTML content is byte-identical. H1 selectors, title
  patterns, and visual snapshots should pass without change.
- `/rfp-radar`: now served by a Next.js page. The H1 pattern is `/.+/` (any
  non-empty string), and the title pattern is `/AECLogix/i`. The page preserves
  the same headline text so this should pass. The visual snapshot will change
  because the page is rendered by Next.js; the owner or CI must rebaseline this
  snapshot after the preview deploy is reviewed. The spec already has no committed
  snapshot file for this path, so first run on the preview will capture fresh.
- `/api/subscribe?smoke=1`: the new App Router handler preserves the smoke
  short-circuit and returns `{ success: true, smoke: true }`. Test passes as-is.

The `asset-check.yml` script (`scripts/check-asset-references.py`) excludes
`.next` already. HTML files in `public/` are scanned; all their local asset
references resolve because images, downloads, and favicon are also in `public/`.
The script does not scan `.tsx` files so the Next.js source is not affected.

---

## Risk list and rollback

**Rollback is free**: the branch is never merged until Randy approves the Vercel
preview deploy. If the preview has any issue, do not merge. The existing main
branch and live site are untouched.

**Risks:**

1. `public/index.html` serving: Next.js serves files from `public/` at the root.
   If a Next.js App Router page conflicts with a `public/` file for the same
   path, Next.js prefers the page. The only paths with App Router pages are
   `/rfp-radar` and `/rfp-radar/app`. All 12 marketing page paths have no
   competing App Router pages.

2. Visual snapshots for `/rfp-radar`: the native Next.js page will look different
   from the old static HTML at the pixel level. The snapshot must be rebaselined.
   No committed snapshot exists yet, so this is a first-capture, not a diff
   failure.

3. No server-side session store: the in-memory token gate was removed. The full
   checklist is returned from `/api/rfp/extract` and held in the browser. The
   email gate is a client-side display speed bump only, matching the original
   static site behavior. This is correct for a lead-magnet, not a security boundary.

4. `pdf-parse` test-data conflict: `pdf-parse` tries to read a test PDF from a
   path relative to `node_modules`. In some Next.js 14 builds this causes a
   build-time error. Workaround is to import `pdf-parse` via `require()` inside
   the async function body (already done in `lib/parse-file.ts` from the
   reference).

5. The `check-asset-references.py` script will scan HTML files in `public/`. Any
   reference to a local asset that does not exist in `public/` will fail the
   `asset-check` CI job. All assets from the original repo are copied to `public/`
   to prevent this.
