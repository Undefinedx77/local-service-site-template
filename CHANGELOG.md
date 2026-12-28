# Changelog

All notable changes are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [0.1.0] - 2026-12-28

### Added

- `src/site.config.ts` with a zod schema, checked at the start of every build and dev run.
- Landing page with services, service area, hours, contact, optional license line and optional quote form, all from the config.
- Accessibility: landmarks, skip link, focus ring, keyboard-operable mobile menu, reduced motion, jsx-a11y lint, palette contrast test.
- Prerendered static output; CI build and HTML checks.

### Changed (from the Lovable scaffold)

- All business details moved to the config and replaced with a fictional sample; the demo banner added.
- Lovable build wrapper and error-reporting hooks removed; bun replaced by npm; 41 unused UI components and their packages removed; hero photo replaced by SVG.

### Requirements

- Node 22.13 or newer. CI tests Node 22 and 24.
