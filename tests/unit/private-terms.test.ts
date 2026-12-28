// "No real-business strings": the page source and the built HTML must contain none of the private
// terms in the denylist (the original business's name, phone, city and similar). The denylist is
// never committed: it comes from SCAN_DENYLIST, SCAN_DENYLIST_FILE or a gitignored .scan-denylist.
// Without one (as in CI) this test is skipped with a notice; the CI scan still runs the generic rules.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadDenylist, scanDirectory } from '../../scripts/scan-sensitive.ts';

const root = fileURLToPath(new URL('../../', import.meta.url));
const fromFile = process.env['SCAN_DENYLIST_FILE'] && existsSync(process.env['SCAN_DENYLIST_FILE']) ? readFileSync(process.env['SCAN_DENYLIST_FILE'], 'utf8').split('\n').join(',') : '';
const denylist = loadDenylist({ SCAN_DENYLIST: [process.env['SCAN_DENYLIST'] ?? '', fromFile].join(',') }, root);
if (denylist.length === 0) console.info('private-terms test skipped: no denylist (set SCAN_DENYLIST_FILE to run it)');

describe.skipIf(denylist.length === 0)('no real-business strings', () => {
  it.each(['src', 'dist/client'])('%s contains no denylisted term', (dir) => {
    const path = `${root}${dir}`;
    if (!existsSync(path)) return;
    // findings report a term number, never the term
    expect(scanDirectory(path, denylist).findings.filter((f) => f.includes('[denylist]'))).toEqual([]);
  });
});
