// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { LandingPage } from '../../src/components/site/LandingPage.tsx';
import { parseSiteConfig, type SiteConfig } from '../../src/config/schema.ts';
import { site } from '../../src/lib/site.ts';
import { siteConfig } from '../../src/site.config.ts';

afterEach(cleanup);
const withConfig = (patch: Partial<SiteConfig>) => parseSiteConfig({ ...siteConfig, ...patch });

describe('landing page', () => {
  it('has the landmarks and exactly one h1', () => {
    const { container } = render(<LandingPage site={site} />);
    expect(screen.getByRole('banner')).toBeTruthy();
    expect(screen.getByRole('main')).toBeTruthy();
    expect(screen.getByRole('contentinfo')).toBeTruthy();
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeTruthy();
    expect(container.querySelectorAll('h1')).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(site.tagline);
  });

  it('headings never skip a level', () => {
    const { container } = render(<LandingPage site={site} />);
    const levels = [...container.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => Number(h.tagName[1]));
    levels.forEach((level, i) => {
      if (i > 0) expect(level - (levels[i - 1] ?? 0)).toBeLessThanOrEqual(1);
    });
  });

  it('starts with a skip link to the main content', () => {
    const { container } = render(<LandingPage site={site} />);
    const first = container.querySelector('a');
    expect(first?.textContent).toBe('Skip to content');
    expect(first?.getAttribute('href')).toBe('#main');
    expect(container.querySelector('#main')).not.toBeNull();
  });

  it('shows the demo banner only when demo is true', () => {
    render(<LandingPage site={site} />);
    expect(screen.getByRole('note').textContent).toMatch(/^Demo site: fictional business/);
    cleanup();
    render(<LandingPage site={withConfig({ demo: false })} />);
    expect(screen.queryByRole('note')).toBeNull();
  });

  it('every image and svg has alt text or is hidden from assistive tech', () => {
    const { container } = render(<LandingPage site={site} />);
    for (const img of container.querySelectorAll('img')) expect(img.getAttribute('alt')).toBeTruthy();
    for (const svg of container.querySelectorAll('svg')) expect(svg.getAttribute('aria-hidden')).toBe('true');
  });

  it('every phone link dials the configured number, and the email link uses mailto', () => {
    const { container } = render(<LandingPage site={site} />);
    const tels = [...container.querySelectorAll('a[href^="tel:"]')];
    expect(tels.length).toBeGreaterThanOrEqual(3);
    for (const a of tels) expect(a.getAttribute('href')).toBe('tel:+15555550142');
    expect(container.querySelector('a[href="mailto:hello@example.com"]')).not.toBeNull();
  });

  it('renders every configured service, area and hours row', () => {
    render(<LandingPage site={site} />);
    for (const s of site.services) expect(screen.getByRole('heading', { name: s.name })).toBeTruthy();
    for (const a of site.serviceArea) expect(screen.getAllByText(a, { exact: false }).length).toBeGreaterThan(0);
    for (const h of site.hours) expect(screen.getByText(h.time)).toBeTruthy();
  });

  it('shows the license line when configured, and nothing when not', () => {
    render(<LandingPage site={site} />);
    expect(within(screen.getByRole('contentinfo')).getByText(/License DEMO-0000/)).toBeTruthy();
    cleanup();
    const { license: _l, ...rest } = siteConfig;
    render(<LandingPage site={parseSiteConfig(rest)} />);
    expect(within(screen.getByRole('contentinfo')).queryByText(/License/)).toBeNull();
  });

  it('has no quote form unless a form action is configured', () => {
    const { container } = render(<LandingPage site={site} />);
    expect(container.querySelector('form')).toBeNull();
  });

  it('the quote form posts to the configured https action, and every field has a label', () => {
    const { container } = render(<LandingPage site={withConfig({ quoteFormAction: 'https://example.com/quote' })} />);
    const form = container.querySelector('form');
    expect(form?.getAttribute('action')).toBe('https://example.com/quote');
    expect(form?.getAttribute('method')).toBe('post');
    for (const name of ['Name', 'Phone', 'What do you need?']) expect(screen.getByLabelText(name)).toBeTruthy();
    expect(screen.getByRole('form', { name: 'Request a quote' })).toBeTruthy();
  });

  it('the mobile menu is a labeled button that opens a dialog with the links', () => {
    render(<LandingPage site={site} />);
    const button = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(button);
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('navigation', { name: 'Mobile' })).toBeTruthy();
    expect(within(dialog).getByRole('link', { name: 'Services' }).getAttribute('href')).toBe('#services');
  });

  it('hides the highlights strip when there are none', () => {
    render(<LandingPage site={withConfig({ highlights: [] })} />);
    expect(screen.queryByRole('region', { name: 'Highlights' })).toBeNull();
  });
});
