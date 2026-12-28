# Review Report: local-service-site-template

## Status

**History note:** this repository's history was replaced on 2026-12-28 by one fresh commit with identical files (CR-05). Commit hashes quoted below for earlier gates and reviews refer to the replaced history.


| Review | Status |
|---|---|
| Self-review during the build (Claude Code) | Done, below |
| Independent review | Separate Claude session on commit `75db6b3`, 2026-12-27. Findings: 1, all fixed or recorded (see "Independent review findings"). |
| Owner review (Joey Al) | Done, 2026-12-27: read the README on GitHub and reviewed the repository |
| Gemini review | Not done: the CLI's free sign-in no longer supports this client. Not claimed anywhere |

The README's "How this was built" line is: "Built with Claude Code. Independently reviewed in a separate Claude session, and reviewed by Joey Al. Details in REVIEW-REPORT.md."

Owner review: Joey Al, 2026-12-27

## Phase 5 results (fresh clone, commit `b9e7c88`)

| Check | Result |
|---|---|
| `npm ci`, `npm audit` | OK, 0 vulnerabilities |
| typecheck (strict), lint (typescript-eslint strict, jsx-a11y strict) | OK |
| tests | 60 passed, 2 skipped (the denylist check, which needs the private list) in 5 files, three runs, no flakes |
| denylist check with the private list | 2 passed: `src/` and the built `dist/client/` contain no denylisted term |
| coverage (config, page components, site loader) | 100% lines / 92.9% branches |
| `npm run build` | OK; the built HTML has the demo banner and exactly one `h1` |
| bad config | the build stops with `site.config.ts is invalid: phone: use the format (555) 555-0142` and writes no `dist/` (checked on a scratch copy) |
| `npm run dev` | serves the page on port 5173 |
| canary, gitleaks (git history), scanner with denylist, greps, source-specific string search | CLEAN |

## Self-review findings

| ID | Finding | Fix | Status |
|---|---|---|---|
| R-01 | The README said the dev server runs on port 3000; it runs on 5173. | Corrected after running it. | Fixed |
| R-02 | The scanner's phone rule flagged the OKLab matrix coefficients in the contrast test. | Coefficients moved into two matrix constants, each line `scan:allow` with the reason. | Fixed |
| R-03 | The pre-commit hook wasn't enabled for the first two commits (the npm `prepare` script doesn't run when installing named packages). | Enabled; the gate's gitleaks and scanner pass over the full history covers those commits. CONTRIBUTING tells contributors to run `npm install`, which does run `prepare`. | Fixed |
| R-04 | The separator component was kept by the plan's list but isn't used. | Removed with its package. | Fixed |
| R-05 | `eslint-plugin-jsx-a11y` doesn't support ESLint 10 yet. | ESLint 9 in this repo (ADR-004). | Accepted |

## Open items

- Screenshot placeholder in the README.
- Joey deploys to Vercel after review (plan); the README's hosting settings are standard but untested for this repo.
- Contrast is checked for the palette tokens, not for every rendered element; no automated axe run in a real browser.

## Fix pass (2026-12-27)

One pass of fixes before the owner's review, pushed as one push.

- Dependabot: the `actions/checkout` and `actions/setup-node` updates were merged after CI passed on each; the TypeScript 7 group PR was closed, and TypeScript major updates are now ignored in `.github/dependabot.yml` (see `docs/DECISIONS.md`).
- Gate re-run in a fresh clone at `5b560b9`: canary caught by all three tools, gitleaks on full history clean, scanner with the private denylist 0 findings, 62 tests passed, two repeat runs green.

## Independent review findings

From the separate Claude session's review of commit `75db6b3` (2026-12-27).

| ID | Severity | Finding | Fix |
|---|---|---|---|
| CR-05 | Medium | This audit's removal table quoted enough specifics (rating, review count, years in business, founding year) to identify the real business. | Removals now described in general terms; specifics kept only in a private note outside the repo; denylist scan re-run. Recorded as SECURITY-AUDIT F-07. On 2026-12-28 the git history was replaced with one fresh commit of identical files (same tree hash), and the GitHub repository was recreated, so the old wording is in no commit. |
