// WCAG 2.2 AA contrast for the palette in src/styles.css (4.5:1 for normal text).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../../src/styles.css', import.meta.url), 'utf8');
const root = css.slice(css.indexOf(':root {'), css.indexOf('}', css.indexOf(':root {')));

function token(name: string): [number, number, number] {
  const m = new RegExp(`--${name}: oklch\\(([\\d.]+) ([\\d.]+) ([\\d.]+)\\)`).exec(root);
  if (!m) throw new Error(`no oklch token --${name}`);
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

// Published OKLab conversion matrices (Björn Ottosson). The long decimals look like phone numbers to the scanner.
const LMS_FROM_LAB = [
  [1, 0.3963377774, 0.2158037573], // scan:allow (OKLab matrix)
  [1, -0.1055613458, -0.0638541728], // scan:allow (OKLab matrix)
  [1, -0.0894841775, -1.291485548], // scan:allow (OKLab matrix)
] as const;
const RGB_FROM_LMS = [
  [4.0767416621, -3.3077115913, 0.2309699292], // scan:allow (OKLab matrix)
  [-1.2684380046, 2.6097574011, -0.3413193965], // scan:allow (OKLab matrix)
  [-0.0041960863, -0.7034186147, 1.707614701], // scan:allow (OKLab matrix)
] as const;
const dot = (row: readonly [number, number, number], v: readonly [number, number, number]) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2];

/** OKLCH → relative luminance, via OKLab and linear sRGB (clamped to the sRGB gamut). */
export function luminance([L, C, h]: [number, number, number]): number {
  const lab = [L, C * Math.cos((h * Math.PI) / 180), C * Math.sin((h * Math.PI) / 180)] as const;
  const lms = LMS_FROM_LAB.map((row) => dot(row, lab) ** 3) as unknown as [number, number, number];
  const [R, G, B] = RGB_FROM_LMS.map((row) => Math.min(1, Math.max(0, dot(row, lms))));
  return 0.2126 * (R ?? 0) + 0.7152 * (G ?? 0) + 0.0722 * (B ?? 0);
}
const ratio = (x: string, y: string) => {
  const [hi, lo] = [luminance(token(x)), luminance(token(y))].sort((p, q) => q - p) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
};

describe('palette contrast (WCAG AA, 4.5:1)', () => {
  it('sanity: white on black is 21:1', () => {
    expect((luminance([1, 0, 0]) + 0.05) / (luminance([0, 0, 0]) + 0.05)).toBeCloseTo(21, 1);
  });
  it.each([
    ['foreground', 'background'],
    ['foreground', 'surface'],
    ['muted-foreground', 'background'],
    ['muted-foreground', 'surface'],
    ['primary-foreground', 'primary'],
    ['primary', 'background'],
    ['primary', 'surface'],
    ['background', 'foreground'],
  ])('%s on %s', (fg, bg) => {
    expect(ratio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});
