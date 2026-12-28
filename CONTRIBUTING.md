# Contributing

1. `npm install` (also points git at `.githooks/`, so the pre-commit hook runs gitleaks and the sensitive-data scanner).
   Install [gitleaks](https://github.com/gitleaks/gitleaks) 8.x, or set `GITLEAKS_BIN` to its path.
2. Make the change with a test. Page tests render `LandingPage` in jsdom (`tests/page/`).
3. `npm run verify` runs typecheck, lint (including jsx-a11y), tests with the coverage gate, the build and the scan.
4. Use conventional commits (`feat:`, `fix:`, `test:`, `docs:`, `chore:`).

**Changing colors:** the contrast test in `tests/unit/contrast.test.ts` reads `src/styles.css`. Keep every pair at 4.5:1 or above.

**Sample content must stay fictional:** 555-01xx numbers, `example.com` addresses, no real business, person or review. Private terms for the scanner go in `SCAN_DENYLIST` or a gitignored `.scan-denylist` file.
