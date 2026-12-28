# Security Audit: local-service-site-template

Phase 3 (sanitize) and Phase 4 (build) audit, 2026-12-27. Every finding, its fix and its status. The gate for Phase 5 is zero open findings. **Open findings: 0 in the files.** F-07's old wording is still in the git history (see REVIEW-REPORT.md).

## Scope

| Destination | Source | Notes |
|---|---|---|
| `src/routes/__root.tsx`, `src/router.tsx`, `src/styles.css`, `src/lib/utils.ts`, `src/routes/README.md`, `components.json` | a local copy of Joey's private Lovable site repo, without its `.git` (fresh history) | Lovable meta tags, error hook and React Query removed; fonts and the animation class changed |
| `src/components/ui/{button,input,label,textarea,sheet}.tsx` | same | Unchanged shadcn/ui components |
| `src/routes/index.tsx` | same | Rewritten: every business string moved to `src/site.config.ts`, then replaced with a fictional sample |
| `src/config/`, `src/site.config.ts`, `src/lib/site.ts`, `src/components/site/`, `vite.config.ts`, tests, docs | new | |
| `.githooks/`, CI, Dependabot, `scripts/scan-sensitive.ts` and its test | `ai-content-pipeline` | Shared tooling. The scanner also skips the build's `.tanstack/`, `.output/` and `.nitro/` folders |

The source repository itself was only read, never modified (`git status` in it is clean). It stays private, and this repo doesn't name it.

## Removed or replaced (anonymization log)

| Item in the source | What happened |
|---|---|
| The real business name, in the title, meta tags, nav, footer and copyright | Replaced by `name` from the config: "Sample Plumbing Co." |
| The real phone number (in several places, including `tel:` links and meta description) | Replaced by `(555) 555-0142`, in the range reserved for fiction |
| The real ZIP code, home city and nearby city names | Replaced by "Anytown, CA 00000" and generic area names |
| Four customer reviews with reviewers' real names, and a "recent response" quote | Removed. They named private individuals. No reviews or testimonials in the template |
| Three staff first names (inside the reviews) | Removed with the reviews |
| A star rating, a review count and a "trusted by" count | Removed: unverifiable here |
| Years in business and a founding year | Removed |
| Trust badges (licensed, bonded, insured, background-checked) | Removed. The template shows a license line only when `license` is configured |
| A promised response time and a "technicians en route" live-status bar | Removed: invented live status and response time |
| A named regional utility's rebate program | Removed |
| `src/assets/hero-plumber.jpg` | Removed (unknown provenance, possible metadata); replaced by `HeroArt.tsx`, an SVG drawn in code |
| The quote form, which collected name, phone and address and then discarded them (it only dialed the phone) | Removed; an optional form posts to a configured `https://` action (ADR-005) |
| `.lovable/project.json`, `bun.lock`, `bunfig.toml`, `.prettierrc`, `.prettierignore` | Removed |
| `@lovable.dev/vite-tanstack-config`, `src/lib/lovable-error-reporting.ts` | Removed (F-02) |
| `src/server.ts`, `src/start.ts`, `src/lib/error-capture.ts`, `src/lib/error-page.ts`, `src/lib/config.server.ts`, `src/lib/api/example.functions.ts`, `src/hooks/use-mobile.tsx` | Removed: sandbox error capture and template examples, not used by a static page |
| 41 of 46 shadcn/ui components and their 30+ packages | Removed (unused) |
| `@fontsource/*` fonts | Removed; system font stack |

## Checks run

| Check | Tool | Result |
|---|---|---|
| Canary first | random fake GitHub token planted in a scratch copy outside the repo | Caught by gitleaks, the scanner and `/usr/bin/grep`; the copy was deleted |
| Secrets, whole tree and then git history | gitleaks 8.30.1 `dir --redact`, `git --redact` | No leaks found |
| Sensitive-data rules + private denylist (13 terms) | `scripts/scan-sensitive.ts` | 0 findings. The same scan on a scratch copy of the source page found 17 denylist hits and 3 non-fictional phone numbers, so the scan covers what was removed |
| Source-specific strings (business name, phone digits, ZIP, all 7 city names, staff and reviewer names, rating, years, utility name, `lovable`, the photo file name) | `/usr/bin/grep -iF` with a term list kept in the session scratchpad, never in the repo | 0 in the repo and 0 in the built HTML (1 hit for "EXPRESS" in the MIT license's "EXPRESS OR IMPLIED") |
| Private-terms test | `tests/unit/private-terms.test.ts` with the denylist | `src/` and `dist/client/` clean |
| Key prefixes | `/usr/bin/grep -E` | 1 hit, the scanner's own rules |
| n8n hosts, UUIDs, Google Drive/Docs URLs, IP addresses, home paths, hostname, username, real CA ZIP codes, scraping terms | grep | 0 |
| 32+ character hex | grep | 4, all public pins in CI, each `scan:allow` |
| Phone-like | grep | 27: the fictional `(555) 555-0142` in several formats, and OKLab matrix coefficients in the contrast test (each line `scan:allow`) |
| Emails | grep | 4, all on reserved `example.*` domains |
| Images, PDFs | `find` | None |
| `npm audit` | npm | 0 vulnerabilities |

## Findings

| ID | Severity | Finding | Fix | Status |
|---|---|---|---|---|
| F-01 | High | **Real business and personal data in the source page**: business name, phone, location, and reviews naming private individuals. | Everything moved to the config and replaced with fictional values; reviews removed. Logged above. The denylist test and scans check it. | Fixed |
| F-02 | Low | **Opaque build wrapper and error hook.** The Lovable config bundled undisclosed dev plugins, and the error boundary forwarded errors (with the page path) to a Lovable sandbox global. Neither sends data outside Lovable's editor, but neither is visible in the repo. | Replaced by an explicit Vite config; the hook was removed (ADR-002). | Fixed |
| F-03 | Medium | **A form that discarded visitor data.** It asked for name, phone and address, then dialed the phone without sending anything. | Form shown only with a configured `https://` action (ADR-005). Tests cover both cases. | Fixed |
| F-04 | Medium | **Unverifiable trust claims** (rating, review count, years, response time, licensing, live status). | Removed. The `highlights` field is documented as "only things you can back up". | Fixed |
| F-05 | Info | **A demo site could be indexed and mistaken for a real business.** | With `demo: true` (the sample), the page shows a banner and a `noindex` meta tag. Tests check the banner; CI checks it in the built HTML. | Fixed |
| F-06 | Info | **Photo of unknown provenance** (license and metadata unknown). | Replaced by an SVG drawn in code. | Fixed |
| F-07 | Medium | **This audit made the real business easy to identify** (found by independent review, CR-05). The removal table quoted the original site's exact rating, review count, years in business and founding year; with "plumbing", that was enough to find the business on a map search. | The table now describes each removal in general terms; the specifics are kept only in a private note outside the repository. The denylist scan was re-run. The earlier wording remains in this repository's git history; see REVIEW-REPORT.md. | Fixed in the files; history open |

## Residual risk

- Owners can still enter claims they can't back up; the README and the schema comments say not to.
- The template hasn't been deployed; the static hosting settings in the README are standard but unverified for this repo.
