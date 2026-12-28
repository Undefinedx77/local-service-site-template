# local-service-site-template

[![ci](https://github.com/Undefinedx77/local-service-site-template/actions/workflows/ci.yml/badge.svg)](https://github.com/Undefinedx77/local-service-site-template/actions/workflows/ci.yml)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**A configurable, accessible landing page for a local service business: one validated config file, one build.**

A plumber, electrician, cleaner or landscaper edits [`src/site.config.ts`](src/site.config.ts) (name, phone, services, service area, hours, license) and runs `npm run build`. The build checks the config first and stops with the exact field and rule if anything is off. The output is a static, prerendered page any static host can serve.

The bundled sample is **Sample Plumbing Co.**, a fictional business. The page shows a "Demo site: fictional business" banner and a `noindex` tag until you set `demo: false`.

## Screenshot

> _Screenshot goes here._

## Quickstart

Node 22.13 or newer (Node 22 or 24 LTS).

```bash
git clone https://github.com/Undefinedx77/local-service-site-template.git
cd local-service-site-template
npm install
npm run dev        # http://localhost:5173
npm run build      # validates the config, prerenders dist/client/index.html
```

## Make it yours

Everything on the page comes from `src/site.config.ts`:

| Field | Rule | Notes |
|---|---|---|
| `demo` | boolean | `true` shows the fictional-business banner and adds `noindex`. Set to `false` for a real business. |
| `name`, `tagline` | 1–80, 1–120 characters | The tagline is the page's only `h1` |
| `description` | 50–160 characters | Search-result snippet |
| `phone` | `(555) 555-0142` format | Every call button uses it, as an E.164 `tel:` link |
| `email` | a valid address | |
| `address` | street, city, two-letter `region`, five-digit `postalCode` | |
| `serviceArea` | 1–24 places | |
| `services` | 1–12 `{ name, description }`, no duplicate names | |
| `highlights` | up to 6 short statements, optional | Only things you can back up. No invented ratings, review counts or years in business. |
| `hours` | 1–7 `{ days, time }` | |
| `license` | optional `{ number, authority }` | See below |
| `quoteFormAction` | optional `https://` URL | Where the quote form posts (a form service you control). Leave it out and the page shows call and email buttons only, so no visitor fills in a form that goes nowhere. |

Unknown keys are rejected, so a typo never fails silently. Colors are CSS variables in [`src/styles.css`](src/styles.css); the contrast test checks every text pair against WCAG AA when you change them.

**Contractor license (California).** California requires licensed contractors to include their CSLB license number in their advertising (Business and Professions Code section 7030.5). Set `license` and it's shown in the footer. Check CSLB's current guidance for your trade. This is not legal advice.

## Accessibility

- Landmarks (`header`, `nav`, `main`, `footer`), one `h1`, no skipped heading levels
- A skip link as the first focusable element; a visible focus ring on everything
- A keyboard-operable mobile menu (a Radix dialog: focus is trapped while open and restored on close)
- Decorative art hidden from screen readers; every form field labeled
- `prefers-reduced-motion` turns off animations and smooth scrolling
- `eslint-plugin-jsx-a11y` (strict) in lint; a contrast test for the palette

## Deploy

`npm run build` writes a static site to `dist/client/`. On Vercel, Netlify or Cloudflare Pages, set the build command to `npm run build` and the output directory to `dist/client`. This template hasn't been deployed as part of this repo.

## Verification results (synthetic sample data)

These numbers come from this repo's own test run on the fictional sample config, not from a live site.

- **62 tests** in 5 files (vitest), all passing on Node 22. Two of them, the private-terms check, run only when a private denylist is provided (locally); in CI they're skipped and the generic scan still runs.
- **Coverage of the config, page components and site loader: 100% of lines, 92.9% of branches** (CI fails under 80%).
- **Build:** the page prerenders to a single 568 KB `dist/client` folder; CI checks that the built HTML has the demo banner and exactly one `h1`.
- **WCAG AA contrast:** all 8 text and background pairs in the palette are at or above 4.5:1.

## Built with

TanStack Start, React 19, Vite 8, Tailwind CSS 4 and shadcn/ui components (Radix). The initial scaffold was generated with [Lovable](https://lovable.dev); this repo removes its build wrapper and error-reporting hooks (see [docs/DECISIONS.md](docs/DECISIONS.md)).

## How this was built

Built with Claude Code. Independently reviewed in a separate Claude session, and reviewed by Joey Al. Details in REVIEW-REPORT.md.

## License and contact

MIT. See [LICENSE](LICENSE).

Questions or project inquiries: see my GitHub profile.
