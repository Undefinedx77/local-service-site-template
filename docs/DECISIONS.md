# Decisions

## ADR-001: npm instead of bun

**Decision.** `package-lock.json` and `npm install`. The bun lockfile and `bunfig.toml` were removed.
**Why.** npm ships with Node, so the quickstart needs nothing extra, and it matches the other repos and CI.
**Cost.** Slower installs than bun.

## ADR-002: Plain Vite config instead of the Lovable wrapper

**Decision.** `vite.config.ts` lists its plugins (TanStack Start, React, Tailwind) and uses Vite's built-in tsconfig paths. The `@lovable.dev/vite-tanstack-config` wrapper, the Lovable error-reporting hook, the sandbox error-capture server entry and the template's example server function were removed.
**Why.** The wrapper hides which plugins run (including a dev-only component tagger and error-logger plugins). The error hook forwarded errors to a Lovable sandbox global. A template should show everything it does. None of these sent data outside Lovable's own editor, but none is needed here.
**Cost.** Editing the site in Lovable again would need its config back.

## ADR-003: Prerendered static output

**Decision.** TanStack Start's prerender builds `dist/client/index.html`. React Query was removed; there is no server code.
**Why.** A landing page has no per-request data. Static HTML is fast, cheap to host anywhere, and has nothing to patch on a server.
**Cost.** A contact form needs an outside form service (ADR-005).

## ADR-004: ESLint 9 in this repo

**Decision.** ESLint 9.39 here; the other repos use ESLint 10.
**Why.** `eslint-plugin-jsx-a11y` 6.10.2, the current release, declares support for ESLint up to 9. The accessibility rules matter more for this repo than the newer ESLint.
**Cost.** One more version to track. Move to 10 when the plugin supports it.

## ADR-005: No quote form unless it has somewhere to go

**Decision.** The form is shown only when `quoteFormAction` is set to an `https://` URL; it posts there.
**Why.** The original form collected a name, phone and address and then discarded them (it just dialed the phone). A form that looks like it sends but doesn't misleads visitors and wastes their data.
**Cost.** Owners who want a form must pick a form service.

## ADR-006: Generated art and system fonts

**Decision.** The hero photo was replaced by an SVG drawn in code; web fonts were replaced by the system font stack.
**Why.** No image license or photo metadata to manage, no font files to download, faster first paint.
**Cost.** Less brand personality out of the box; owners can add their own.

## ADR-007: Only the components the page uses

**Decision.** Five of the 46 scaffolded shadcn/ui components remain, with their Radix dependencies; the rest and their packages were removed.
**Why.** Fewer dependencies to update and audit. Add components back with the shadcn CLI (`components.json` is kept).

## ADR-008: Node 22.13 or newer, Vitest 5, TypeScript 6

Same tooling floor as the other repos.

## ADR-009: TypeScript major updates wait for typescript-eslint

Dependabot ignores TypeScript major versions (`.github/dependabot.yml`): the TypeScript 7 update failed `npm ci` because typescript-eslint 8.77 doesn't support it yet, so a major moves only by hand, once the linter does.

## ADR-010: @types/node follows the lowest supported Node

Dependabot ignores major `@types/node` updates, so the types match Node 22 (the `engines` floor) and code can't use APIs that Node 22 lacks.

## ADR-011: ESLint majors wait for the accessibility plugin

Dependabot ignores major ESLint updates (`eslint`, `@eslint/js`): ESLint 10 failed CI because `eslint-plugin-jsx-a11y` doesn't support it yet (ADR-004).
