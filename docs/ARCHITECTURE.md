# Architecture

```
src/site.config.ts          the one file a business edits (typed against the schema's input type)
src/config/schema.ts        zod schema, parseSiteConfig (all problems at once), telHref
src/lib/site.ts             the parsed config the page renders
src/components/site/        LandingPage (all sections), HeroArt (SVG drawn in code)
src/components/ui/          the five shadcn/ui components the page uses: button, input, label, textarea, sheet
src/routes/__root.tsx       HTML shell, 404 and error pages
src/routes/index.tsx        "/" with meta tags from the config
vite.config.ts              TanStack Start (prerender), React, Tailwind, config validation plugin
```

```mermaid
flowchart LR
  C[src/site.config.ts] --> V{vite build<br/>validate-site-config}
  V -- invalid --> X[build stops:<br/>field + rule]
  V -- valid --> P[TanStack Start prerender]
  P --> H[dist/client/index.html<br/>static, any host]
```

The config is checked twice: by TypeScript in the editor (`satisfies SiteConfigInput`), and by zod at the start of every `vite build` and `vite dev`, which also catches rules TypeScript can't express (formats, lengths, duplicate services).
