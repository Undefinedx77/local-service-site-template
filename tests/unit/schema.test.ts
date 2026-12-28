import { describe, expect, it } from 'vitest';
import { parseSiteConfig, SiteConfigError, SiteConfigSchema, telHref, type SiteConfigInput } from '../../src/config/schema.ts';
import { siteConfig } from '../../src/site.config.ts';

const base: SiteConfigInput = siteConfig;
const issues = (input: unknown) => {
  const r = SiteConfigSchema.safeParse(input);
  return r.success ? [] : r.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`);
};

describe('site config schema', () => {
  it('the bundled sample is valid and fills defaults', () => {
    expect(parseSiteConfig(base).name).toBe('Sample Plumbing Co.');
    const { highlights: _h, ...noHighlights } = base;
    expect(parseSiteConfig(noHighlights).highlights).toEqual([]);
  });

  it('a missing phone stops the build with the field name', () => {
    const { phone: _p, ...rest } = base;
    expect(() => parseSiteConfig(rest)).toThrow(SiteConfigError);
    expect(() => parseSiteConfig(rest)).toThrow(/phone:/);
  });

  it.each(['555-555-0142', '(555)555-0142', '+1 555 555 0142', ''])('rejects the phone format %j', (phone) => {
    expect(issues({ ...base, phone })).toEqual(['phone: use the format (555) 555-0142']);
  });

  it.each(['12', 'has space', 'lower-case', 'X'.repeat(21)])('rejects the license number %j', (number) => {
    expect(issues({ ...base, license: { number, authority: 'Board' } })).toEqual(['license.number: letters, digits and dashes only, 4 to 20 characters']);
  });

  it('a license needs its authority', () => {
    expect(issues({ ...base, license: { number: '123456' } })[0]).toMatch(/^license.authority:/);
  });

  it('the license is optional', () => {
    const { license: _l, ...rest } = base;
    expect(parseSiteConfig(rest).license).toBeUndefined();
  });

  it('rejects unknown keys, so a typo is never silently ignored', () => {
    expect(issues({ ...base, tagLine: 'x' })[0]).toMatch(/Unrecognized key/);
  });

  it('rejects duplicate services, bad ZIP and state codes, a short description, a non-https form action', () => {
    expect(issues({ ...base, services: [...base.services, { name: 'LEAK REPAIR', description: 'again' }] })).toEqual(['services.4.name: duplicate service "LEAK REPAIR"']);
    expect(issues({ ...base, address: { ...base.address, postalCode: '1234' } })).toEqual(['address.postalCode: five-digit ZIP code']);
    expect(issues({ ...base, address: { ...base.address, region: 'Calif' } })).toEqual(['address.region: two-letter state code, e.g. CA']);
    expect(issues({ ...base, description: 'too short' })[0]).toMatch(/^description:/);
    expect(issues({ ...base, quoteFormAction: 'http://example.com/form' })[0]).toMatch(/^quoteFormAction:/);
    expect(issues({ ...base, quoteFormAction: 'https://example.com/form' })).toEqual([]);
    expect(issues({ ...base, email: 'not-an-email' })[0]).toMatch(/^email:/);
    expect(issues({ ...base, services: [] })[0]).toMatch(/^services:/);
  });

  it('lists every problem at once', () => {
    try {
      parseSiteConfig({ ...base, phone: 'x', email: 'y', serviceArea: [] });
      expect.unreachable();
    } catch (error) {
      expect((error as Error).message.split('\n')).toEqual([
        'site.config.ts is invalid:',
        '  - phone: use the format (555) 555-0142',
        '  - email: Invalid email address',
        '  - serviceArea: Too small: expected array to have >=1 items',
      ]);
    }
  });

  it('telHref makes an E.164 tel: link', () => {
    expect(telHref('(555) 555-0142')).toBe('tel:+15555550142');
  });
});
