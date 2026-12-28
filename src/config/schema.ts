// The one file a business edits is src/site.config.ts; this schema decides what it may contain.
// vite.config.ts parses the config before every build and dev start, so a bad config stops the
// build with the field and the rule, before anything ships.

import { z } from 'zod';

const text = (max: number) => z.string().trim().min(1).max(max);

/** US-style display number, e.g. "(555) 555-0142". */
export const PHONE_PATTERN = /^\(\d{3}\) \d{3}-\d{4}$/;

export const SiteConfigSchema = z
  .strictObject({
    /** Shows a "Demo site: fictional business" banner. Set to false only for a real business. */
    demo: z.boolean(),
    name: text(80),
    tagline: text(120),
    /** Meta description for search results: 50 to 160 characters. */
    description: z.string().trim().min(50).max(160),
    phone: z.string().regex(PHONE_PATTERN, 'use the format (555) 555-0142'),
    email: z.email().max(120),
    address: z.strictObject({
      street: text(120),
      city: text(60),
      region: z.string().regex(/^[A-Z]{2}$/, 'two-letter state code, e.g. CA'),
      postalCode: z.string().regex(/^\d{5}(-\d{4})?$/, 'five-digit ZIP code'),
    }),
    serviceArea: z.array(text(40)).min(1).max(24),
    services: z
      .array(z.strictObject({ name: text(60), description: text(200) }))
      .min(1)
      .max(12),
    /** Short, true statements only, e.g. "Free estimates". No ratings or years unless you can back them up. */
    highlights: z.array(text(40)).max(6).default([]),
    hours: z
      .array(z.strictObject({ days: text(40), time: text(40) }))
      .min(1)
      .max(7),
    /** Contractor license, if the business has one. California requires it in advertising. */
    license: z
      .strictObject({
        number: z.string().regex(/^[A-Z0-9-]{4,20}$/, 'letters, digits and dashes only, 4 to 20 characters'),
        authority: text(80),
      })
      .optional(),
    /** Where the quote form posts (a form service you control). Leave it out and the page shows call and email buttons instead. */
    quoteFormAction: z.url({ protocol: /^https$/ }).optional(),
  })
  .superRefine((c, ctx) => {
    const names = c.services.map((s) => s.name.toLowerCase());
    names.forEach((n, i) => {
      if (names.indexOf(n) !== i) ctx.addIssue({ code: 'custom', path: ['services', i, 'name'], message: `duplicate service "${c.services[i]?.name}"` });
    });
  });

export type SiteConfigInput = z.input<typeof SiteConfigSchema>;
export type SiteConfig = z.output<typeof SiteConfigSchema>;

export class SiteConfigError extends Error {
  override readonly name = 'SiteConfigError';
}

export function parseSiteConfig(input: unknown): SiteConfig {
  const r = SiteConfigSchema.safeParse(input);
  if (r.success) return r.data;
  const lines = r.error.issues.map((i) => `  - ${i.path.join('.') || '(root)'}: ${i.message}`);
  throw new SiteConfigError(`site.config.ts is invalid:\n${lines.join('\n')}`);
}

/** "(555) 555-0142" → "tel:+15555550142" */
export function telHref(phone: string): string {
  return `tel:+1${phone.replace(/\D/g, '')}`;
}
